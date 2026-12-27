import Capacitor
import UIKit

class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(OwnerDevicePlugin())
        bridge?.registerPluginInstance(StoreKitPlugin())
    }
}
