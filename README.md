# Video Player App

A React Native application (version 0.63.4) with video player, play/pause controls, and Google Cast functionality.

## Features

- **Video Player**: Uses react-native-video for video playback
- **Play/Pause Controls**: Custom buttons to control video playback
- **Google Cast Integration**: Cast videos to Chromecast and other compatible devices
- **Responsive Design**: Optimized for different screen sizes
- **Status Display**: Shows current playback and casting status

## Requirements

- React Native 0.63.4
- Node.js (tested with v22.19.0)
- npm (tested with v10.9.3)
- Android Studio / Xcode for mobile development
- Physical device or emulator for testing

## Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd VideoPlayerApp
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Setup for Android

### Google Cast Setup
1. Get your Chromecast App ID from the [Google Cast Developer Console](https://cast.google.com/publish/)
2. Open `android/app/src/main/java/com/videoplayerapp/MainApplication.java`
3. Add the Cast options configuration:

```java
import com.google.android.gms.cast.CastMediaControlIntent;
import com.google.android.gms.cast.framework.CastOptions;
import com.google.android.gms.cast.framework.OptionsProvider;
import com.google.android.gms.cast.framework.SessionProvider;

public class CastOptionsProvider implements OptionsProvider {
    @Override
    public CastOptions getCastOptions(Context context) {
        return new CastOptions.Builder()
                .setReceiverApplicationId(CastMediaControlIntent.DEFAULT_MEDIA_RECEIVER_APPLICATION_ID)
                .build();
    }

    @Override
    public List<SessionProvider> getAdditionalSessionProviders(Context context) {
        return null;
    }
}
```

4. Add the CastOptionsProvider to your AndroidManifest.xml:
```xml
<meta-data
    android:name="com.google.android.gms.cast.framework.OPTIONS_PROVIDER_CLASS_NAME"
    android:value="com.videoplayerapp.CastOptionsProvider" />
```

## Setup for iOS

### Google Cast Setup
1. Open `ios/VideoPlayerApp/Info.plist`
2. Add your Chromecast App ID:
```xml
<key>CastReceiverAppID</key>
<string>YOUR_APP_ID_HERE</string>
```

## Running the App

### Start Metro Bundler
```bash
npm start
```

### Run on Android
```bash
npm run android
```

### Run on iOS
```bash
npm run ios
```

## Usage

1. **Play/Pause**: Tap the Play/Pause button to control video playback
2. **Cast**: Tap the Cast button to connect to a Chromecast device
3. **Cast Video**: When connected to a cast device, tap "Cast Video" to stream the video
4. **Disconnect**: Tap the Disconnect button (when connected) to stop casting

## Video Source

The app currently uses a sample video from Google's sample video library:
`https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`

You can modify the `videoUrl` variable in `App.js` to use your own video source.

## Project Structure

```
VideoPlayerApp/
├── App.js                 # Main application component
├── package.json           # Dependencies and scripts
├── android/               # Android-specific code
├── ios/                   # iOS-specific code
└── node_modules/          # Installed dependencies
```

## Dependencies

- `react-native-video@5.2.1` - Video player component
- `react-native-google-cast@4.3.0` - Google Cast integration
- `react@16.13.1` - React library
- `react-native@0.63.4` - React Native framework

## Troubleshooting

### Metro Bundler Issues
If Metro bundler doesn't start properly:
```bash
npx react-native start --reset-cache
```

### Android Build Issues
If you encounter build issues:
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS Build Issues
If you encounter build issues:
```bash
cd ios
pod install
cd ..
npm run ios
```

### Casting Not Working
1. Ensure your device and Chromecast are on the same network
2. Check that your Chromecast App ID is properly configured
3. Verify that Google Play Services (Android) or Google Cast framework (iOS) are properly installed

## Notes

- This project uses React Native 0.63.4, which is an older version. Some newer features may not be available.
- The casting functionality requires a physical Chromecast device or compatible receiver for testing.
- Video URLs must be accessible from your device/network for streaming to work properly.
