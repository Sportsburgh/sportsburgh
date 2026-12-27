import Capacitor
import UIKit

class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(StoreKitPlugin())
        // If PR #1 is merged first, also register OwnerDevicePlugin() here.
    }
}
