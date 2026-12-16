const { AndroidConfig, withAndroidStyles } = require('expo/config-plugins');

/**
 * Android draws a square grey highlight over any focused control.
 * The components draw their own ring from the tokens, so the system one is turned off.
 */
module.exports = (config) =>
  withAndroidStyles(config, (config) => {
    config.modResults = AndroidConfig.Styles.assignStylesValue(config.modResults, {
      add: true,
      parent: AndroidConfig.Styles.getAppThemeGroup(),
      name: 'android:defaultFocusHighlightEnabled',
      value: 'false',
    });
    return config;
  });
