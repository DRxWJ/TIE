import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  SafeAreaView,
  StatusBar,
  ImageBackground
} from 'react-native';

const { width } = Dimensions.get('window');

const CupheadPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView>
        
        {/* Hero Section with Background */}
        <ImageBackground 
          source={require('../assets/cuphead-mumgn-bothers.png')} 
          style={styles.hero}
        >
          <View style={styles.heroOverlay}>
            <Image 
              source={require('../assets/ddwtd-logo.png')} 
              style={styles.gameLogo} 
              resizeMode="contain" 
            />
            <Text style={styles.tagline}>"Don't Deal With The Devil"</Text>
          </View>
        </ImageBackground>

        {/* Content Body */}
        <View style={styles.body}>
          
          {/* Awards Section - Using the laurel and bafta assets */}
          <View style={styles.awardsRow}>
             <Image source={require('../assets/bafta.png')} style={styles.awardIcon} />
             <Image source={require('../assets/annie.png')} style={styles.awardIcon} />
             <Image source={require('../assets/tga.png')} style={styles.laurelIcon} />
          </View>

          <Text style={styles.description}>
            Cuphead is a classic run and gun action game heavily focused on boss battles. 
            Inspired by cartoons of the 1930s, the visuals and audio are painstakingly 
            created with the same techniques of the era.
          </Text>

          <TouchableOpacity style={styles.buyButton}>
            <Text style={styles.buyButtonText}>GET THE GAME</Text>
          </TouchableOpacity>

          {/* Platforms Row - Using xbox/apple assets */}
          <Text style={styles.sectionTitle}>AVAILABLE ON</Text>
          <View style={styles.platformRow}>
            <Image source={require('../assets/xbox.png')} style={styles.platformIcon} resizeMode="contain" />
            <Image source={require('../assets/ios.png')} style={styles.platformIcon} resizeMode="contain" />
            <Text style={styles.platformText}>STEAM • GOG • SWITCH • PS4</Text>
          </View>

        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© Studio MDHR Entertainment Inc.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  hero: {
    width: '100%',
    height: 450,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  gameLogo: {
    width: width * 0.8,
    height: 120,
  },
  tagline: {
    color: '#FFCC00', // Cuphead Yellow
    fontSize: 18,
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginTop: 10,
  },
  body: {
    padding: 25,
    alignItems: 'center',
  },
  awardsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginBottom: 30,
  },
  awardIcon: {
    width: 60,
    height: 60,
  },
  laurelIcon: {
    width: 80,
    height: 40,
  },
  description: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },
  buyButton: {
    backgroundColor: '#FFCC00',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 4,
    marginBottom: 40,
  },
  buyButtonText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 18,
  },
  sectionTitle: {
    color: '#666',
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 20,
  },
  platformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    opacity: 0.8,
  },
  platformIcon: {
    width: 25,
    height: 25,
    tintColor: '#fff', // Forces white color on logos
  },
  platformText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  footerText: {
    color: '#444',
    fontSize: 10,
  }
});

export default CupheadPage;