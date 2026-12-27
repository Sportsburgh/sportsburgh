import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.sportsburgh.desk",
  appName: "Sportsburgh",
  webDir: "apple/www",
  ios: {
    backgroundColor: "#070708",
    contentInset: "automatic",
  },
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
  },
};

export default config;
