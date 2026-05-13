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
  StatusBar
} from 'react-native'; 
import Carousel from 'react-native-reanimated-carousel';

const { width } = Dimensions.get('window');

const MainTIE = () => {
  // Mock data for the top carousel
  const carouselData = [
    { id: '1', image: require('../assets/cuphead.webp') },
    { id: '2', image: require('../assets/hk2.webp') },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header Logo Section */}
        <View style={styles.header}>
          <Image 
            source={require('../assets/TIE.png')} 
            style={styles.mainLogo} 
            resizeMode="contain" 
          />
        </View>

        {/* Hero Carousel */}
        <View style={styles.carouselContainer}>
          <Carousel
            loop
            width={width * 0.9}
            height={200}
            autoPlay={true}
            data={carouselData}
            scrollAnimationDuration={1000}
            renderItem={({ item }) => (
              <Image source={item.image} style={styles.carouselImage} />
            )}
          />
        </View>

        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>
            Welcome To The Indie Explorer!{'\n'}
            Discover the Unknown. Play the Unseen.
          </Text>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>Explore The Games</Text>
          </TouchableOpacity>
        </View>

        {/* Games List (Vertical Stack) */}
        <View style={styles.gamesGrid}>
          {[
            { title: 'INSIDE', img: require('../assets/inside.jpg') },
            { title: 'CUPHEAD', img: require('../assets/cuphead.webp') },
            { title: 'HOLLOW KNIGHT', img: require('../assets/hk1.jpg') },
            { title: 'MINIT', img: require('../assets/minit.jpg') },
          ].map((game, index) => (
            <TouchableOpacity key={index} style={styles.gameCard}>
              <Image source={game.img} style={styles.gameThumb} />
              <View style={styles.gameOverlay}>
                 <Text style={styles.gameTitleText}>{game.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Developer Spotlight */}
        <View style={styles.spotlightSection}>
          <Text style={styles.spotlightHeader}>Developer Spotlight</Text>
          <Text style={styles.spotlightSub}>A little line about what’s being said.</Text>
          
          <View style={styles.devCard}>
            <View style={styles.devHeader}>
              <Image source={require('../assets/Team_Cherryl.webp')} style={styles.devLogo} />
              <View>
                <Text style={styles.devName}>Team Cherry</Text>
                <Text style={styles.devQuote}>“Creators of Hollow Knight”</Text>
              </View>
            </View>
            <Text style={styles.devDesc}>Indie studio crafting deep worlds filled with mystery and challenge.</Text>
          </View>

          <View style={styles.devCard}>
            <View style={styles.devHeader}>
              <Image source={require('../assets/mdhr.png')} style={styles.devLogo} />
              <View>
                <Text style={styles.devName}>Studio MDHR</Text>
                <Text style={styles.devQuote}>“Creators of Cuphead”</Text>
              </View>
            </View>
            <Text style={styles.devDesc}>Your expectations will fly sky high. I felt like I was soaring.</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Image source={require('../assets/TIE2.png')} style={styles.footerLogo} resizeMode="contain" />
          <Text style={styles.footerDescription}>
            Indie Explorer is a platform dedicated to discovering creative indie games and the developers behind them.
          </Text>
          <Text style={styles.footerCopyright}>
            © 2026 Indie Explorer — Front-End Academic Project — Designed by Wajdi
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a', // Dark background matching your screenshot
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  mainLogo: {
    width: width * 0.7,
    height: 60,
  },
  carouselContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#fff',
  },
  welcomeSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  welcomeTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 28,
  },
  exploreButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  exploreButtonText: {
    color: '#000',
    fontWeight: 'bold',
  },
  gamesGrid: {
    paddingHorizontal: 20,
  },
  gameCard: {
    height: 180,
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  gameThumb: {
    width: '100%',
    height: '100%',
  },
  gameOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameTitleText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
  },
  spotlightSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  spotlightHeader: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  spotlightSub: {
    color: '#888',
    marginBottom: 20,
  },
  devCard: {
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  devHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 15,
  },
  devLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  devName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  devQuote: {
    color: '#aaa',
    fontSize: 12,
  },
  devDesc: {
    color: '#ddd',
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    marginTop: 50,
    alignItems: 'center',
    paddingHorizontal: 30,
    borderTopWidth: 0.5,
    borderTopColor: '#444',
    paddingTop: 40,
  },
  footerLogo: {
    width: 120,
    height: 40,
    marginBottom: 20,
  },
  footerDescription: {
    color: '#aaa',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 40,
  },
  footerCopyright: {
    color: '#666',
    fontSize: 10,
    textAlign: 'center',
  }
});

export default MainTIE;