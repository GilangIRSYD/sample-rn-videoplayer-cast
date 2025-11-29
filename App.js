/**
 * Video Player App
 * React Native app with video player, play button, and cast functionality
 */

import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import Video from 'react-native-video';
import { GoogleCast } from 'react-native-google-cast';

const { width } = Dimensions.get('window');

const App = () => {
  const [paused, setPaused] = useState(true);
  const [castConnected, setCastConnected] = useState(false);
  const videoRef = useRef(null);

  // Sample video URL - you can replace this with your video URL
  const videoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  // Toggle play/pause
  const togglePlayPause = () => {
    setPaused(!paused);
  };

  // Initialize casting
  const initializeCast = () => {
    GoogleCast.initializeCast();
    
    GoogleCast.getCastState().then((state) => {
      console.log('Cast State:', state);
      if (state === 'CONNECTED') {
        setCastConnected(true);
      }
    });

    GoogleCast.castStateChanged.subscribe((state) => {
      console.log('Cast State Changed:', state);
      setCastConnected(state === 'CONNECTED');
    });
  };

  // Show cast dialog
  const showCastDialog = () => {
    if (!castConnected) {
      GoogleCast.showCastDialog();
    } else {
      // Disconnect from cast
      GoogleCast.disconnect();
      setCastConnected(false);
    }
  };

  // Cast the video
  const castVideo = () => {
    if (castConnected) {
      const mediaInfo = {
        contentUrl: videoUrl,
        contentType: 'video/mp4',
        metadata: {
          title: 'Sample Video',
          subtitle: 'React Native Video Player',
          images: [
            {
              url: 'https://via.placeholder.com/300x200'
            }
          ]
        }
      };

      GoogleCast.castMedia(mediaInfo)
        .then(() => {
          console.log('Video casted successfully');
        })
        .catch((error) => {
          console.error('Error casting video:', error);
          Alert.alert('Error', 'Failed to cast video');
        });
    } else {
      Alert.alert('Not Connected', 'Please connect to a cast device first');
    }
  };

  // Initialize cast on component mount
  React.useEffect(() => {
    initializeCast();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Video Player</Text>
      </View>

      {/* Video Player */}
      <View style={styles.videoContainer}>
        <Video
          ref={videoRef}
          source={{ uri: videoUrl }}
          style={styles.video}
          controls={true}
          paused={paused}
          resizeMode="contain"
          onLoad={() => console.log('Video loaded')}
          onError={(error) => console.error('Video error:', error)}
        />
      </View>

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity 
          style={styles.playButton} 
          onPress={togglePlayPause}
        >
          <Text style={styles.buttonText}>
            {paused ? 'Play' : 'Pause'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.castButton, castConnected && styles.castButtonConnected]} 
          onPress={showCastDialog}
        >
          <Text style={styles.buttonText}>
            {castConnected ? 'Disconnect' : 'Cast'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Additional cast button for when connected */}
      {castConnected && (
        <View style={styles.additionalControls}>
          <TouchableOpacity 
            style={styles.castVideoButton} 
            onPress={castVideo}
          >
            <Text style={styles.buttonText}>Cast Video</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Status Display */}
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>
          Status: {paused ? 'Paused' : 'Playing'} | 
          Cast: {castConnected ? 'Connected' : 'Disconnected'}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  videoContainer: {
    width: width,
    height: width * 0.5625, // 16:9 aspect ratio
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#1a1a1a',
  },
  playButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  castButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  castButtonConnected: {
    backgroundColor: '#FF9800',
  },
  castVideoButton: {
    backgroundColor: '#9C27B0',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    marginHorizontal: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  additionalControls: {
    alignItems: 'center',
    marginVertical: 10,
  },
  statusContainer: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
  },
});

export default App;
