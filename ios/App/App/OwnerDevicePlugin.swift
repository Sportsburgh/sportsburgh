import Capacitor
import Foundation
import Security
import UIKit

@objc(OwnerDevicePlugin)
public class OwnerDevicePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "OwnerDevicePlugin"
    public let jsName = "OwnerDevice"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getStatus", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "persistOwner", returnType: CAPPluginReturnPromise),
    ]

    @objc func getStatus(_ call: CAPPluginCall) {
        let debug = bridge?.isDevEnvironment ?? CapacitorBridgeFlags.isDebug
        let simulator = bridge?.isSimEnvironment ?? CapacitorBridgeFlags.isSimulator
        let testFlight = Self.isTestFlightBuild()
        let vendorId = UIDevice.current.identifierForVendor?.uuidString
        let configuredOwner = Self.matchesConfiguredOwner(vendorId)
        var keychainOwner = OwnerKeychain.isOwner()

        if debug || simulator || testFlight || configuredOwner {
            OwnerKeychain.setOwner(true)
            keychainOwner = true
        }

        if debug || simulator || testFlight, let vendorId {
            CAPLog.print("Sportsburgh owner device vendor id: \(vendorId)")
        }

        var payload: [String: Any] = [
            "debug": debug,
            "simulator": simulator,
            "testFlight": testFlight,
            "keychainOwner": keychainOwner,
            "configuredOwner": configuredOwner,
        ]
        if let vendorId {
            payload["vendorId"] = vendorId
        }
        call.resolve(payload)
    }

    @objc func persistOwner(_ call: CAPPluginCall) {
        OwnerKeychain.setOwner(true)
        call.resolve()
    }

    private static func isTestFlightBuild() -> Bool {
        #if targetEnvironment(simulator)
        return false
        #else
        guard let receiptName = Bundle.main.appStoreReceiptURL?.lastPathComponent else {
            return false
        }
        return receiptName == "sandboxReceipt"
        #endif
    }

    private static func matchesConfiguredOwner(_ vendorId: String?) -> Bool {
        guard let vendorId, !vendorId.isEmpty else { return false }
        let raw = Bundle.main.object(forInfoDictionaryKey: "SBOwnerDeviceIDs") as? String ?? ""
        let configured = raw
            .split(separator: ",")
            .map { $0.trimmingCharacters(in: .whitespacesAndNewlines).lowercased() }
            .filter { !$0.isEmpty }
        return configured.contains(vendorId.lowercased())
    }
}

private enum CapacitorBridgeFlags {
    static var isDebug: Bool {
        #if DEBUG
        return true
        #else
        return false
        #endif
    }

    static var isSimulator: Bool {
        #if targetEnvironment(simulator)
        return true
        #else
        return false
        #endif
    }
}

private enum OwnerKeychain {
    private static let service = "com.sportsburgh.desk.owner"
    private static let account = "owner-device"

    static func isOwner() -> Bool {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccount as String: account,
            kSecReturnData as String: true,
            kSecMatchLimit as String: kSecMatchLimitOne,
        ]
        var item: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &item)
        guard status == errSecSuccess, let data = item as? Data else { return false }
        return String(data: data, encoding: .utf8) == "1"
    }

    static func setOwner(_ owner: Bool) {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccount as String: account,
        ]
        SecItemDelete(query as CFDictionary)
        guard owner else { return }
        var add = query
        add[kSecValueData as String] = Data("1".utf8)
        add[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        SecItemAdd(add as CFDictionary, nil)
    }
}
