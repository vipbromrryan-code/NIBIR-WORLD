
import React, { useState } from 'react';
import {
  View, Text, StyleSheet,
  ScrollView,
  TouchableOpacity, StatusBar, Image
} from 'react-native';

const anime = [
  { name: "Death Note", poster: "https://via.placeholder.com/120x170?text=Death+Note" },
  { name: "Attack on Titan", poster: "https://via.placeholder.com/120x170?text=AOT" },
  { name: "Chainsaw Man", poster: "https://via.placeholder.com/120x170?text=Chainsaw+Man" },
  { name: "Jujutsu Kaisen", poster: "https://via.placeholder.com/120x170?text=JJK" },
  { name: "Chainsmokers Cat (Yani Neko)", poster: "https://via.placeholder.com/120x170?text=Yani+Neko" },
  { name: "Solo Leveling", poster: "https://via.placeholder.com/120x170?text=Solo+Leveling" },
  { name: "Demon Slayer", poster: "https://via.placeholder.com/120x170?text=Demon+Slayer" },
  { name: "Vinland Saga", poster: "https://via.placeholder.com/120x170?text=Vinland+Saga" },
  { name: "One-Punch Man", poster: "https://via.placeholder.com/120x170?text=OPM" },
  { name: "Black Torch", poster: "https://via.placeholder.com/120x170?text=Black+Torch" },
  { name: "Gantz", poster: "https://via.placeholder.com/120x170?text=Gantz" },
  { name: "Yoasobi Gurashi", poster: "https://via.placeholder.com/120x170?text=Yoasobi+Gurashi" },
  { name: "Overflow", poster: "https://via.placeholder.com/120x170?text=Overflow" },
  { name: "Gachiakuta", poster: "https://via.placeholder.com/120x170?text=Gachiakuta" },
  { name: "Blue Lock", poster: "https://via.placeholder.com/120x170?text=Blue+Lock" },
  { name: "Hanaori-san Still Wants to Fight in the Next Life", poster: "https://via.placeholder.com/120x170?text=Hanaori-san" },
  { name: "An Adventurer's Daily Grind at Age 29", poster: "https://via.placeholder.com/120x170?text=Age+29" },
  { name: "Mob Psycho 100", poster: "https://via.placeholder.com/120x170?text=Mob+Psycho+100" },
  { name: "Tomo-chan Is a Girl!", poster: "https://via.placeholder.com/120x170?text=Tomo-chan" },
  { name: "Yowayowa Teacher", poster: "https://via.placeholder.com/120x170?text=Yowayowa+Teacher" },
  { name: "The Strongest Tank's Labyrinth Raids", poster: "https://via.placeholder.com/120x170?text=Strongest+Tank" },
  { name: "Hunter × Hunter (2011)", poster: "https://via.placeholder.com/120x170?text=HxH" },
  { name: "ERASED", poster: "https://via.placeholder.com/120x170?text=ERASED" },
  { name: "More Than a Married Couple, But Not Lovers", poster: "https://via.placeholder.com/120x170?text=Married+Couple" },
  { name: "Zom 100", poster: "https://via.placeholder.com/120x170?text=Zom+100" },
  { name: "The Share House's Secret Rule", poster: "https://via.placeholder.com/120x170?text=Share+House" },
  { name: "Adam's Sweet Agony", poster: "https://via.placeholder.com/120x170?text=Sweet+Agony" },
  { name: "Campfire Cooking in Another World with My Absurd Skill", poster: "https://via.placeholder.com/120x170?text=Campfire+Cooking" },
  { name: "Fool Night", poster: "https://via.placeholder.com/120x170?text=Fool+Night" }
];



const categories = [
  { icon: '🎌', name: 'Anime' },
  { icon: '🎬', name: 'Movies' },
  { icon: '🎮', name: 'Games' },
  { icon: '📚', name: 'My Library' },
];

export default function App() {
  const [page, setPage] = useState('Home');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080B16" />

      <ScrollView>
        <TouchableOpacity onPress={() => setPage('Home')}>
          <Text style={styles.back}>
            {page === 'Home' ? '' : '‹  BACK'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.logo}>NIBIR WORLD</Text>
        <Text style={styles.subtitle}>YOUR PERSONAL UNIVERSE</Text>

        {page === 'Home' ? (
          <>
            <View style={styles.welcome}>
              <Text style={styles.title}>Welcome Back!</Text>
              <Text style={styles.detail}>
                Everything you love, in one place.
              </Text>
            </View>

            <Text style={styles.heading}>MY COLLECTIONS</Text>

            {categories.map(item => (
              <TouchableOpacity
                key={item.name}
                style={styles.card}
                onPress={() => setPage(item.name)}
              >
                <Text style={styles.icon}>{item.icon}</Text>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            ))}
          </>
        ) : page === 'Anime' ? (
          <>
            <Text style={styles.heading}>❤️ MY ANIME LIBRARY</Text>
            <Text style={styles.detail}>
              {anime.length} Anime • Watched / Started
            </Text>
          {anime.map((item, index) => (
            <View style={styles.animeCard} key={index}>
              <Text style={styles.number}>
                #{index + 1}
              </Text>
              <Image
                source={{ uri: item.poster }}
                style={styles.posterImage}
              />
              <Text style={styles.animeTitle}>
                {item.name}
              </Text>
            </View>
          ))}

            
                  
          </>
        ) : (
          <View style={styles.welcome}>
            <Text style={styles.title}>{page}</Text>
            <Text style={styles.detail}>Coming Soon</Text>
          </View>
        )}

        <Text style={styles.footer}>MADE FOR NIBIR ❤️</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B16',
    paddingHorizontal: 20,
  },
  back: {
    color: '#35D6A0',
    fontSize: 18,
    marginTop: 15,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    letterSpacing: 2,
  },
  subtitle: {
    color: '#35D6A0',
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 7,
    marginBottom: 30,
  },
  welcome: {
    backgroundColor: '#151D30',
    padding: 22,
    borderRadius: 20,
    marginBottom: 30,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  detail: {
    color: '#AAB4CC',
    fontSize: 13,
    marginTop: 8,
  },
  heading: {
    color: '#35D6A0',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#151D30',
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 28,
    marginRight: 16,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },
  arrow: {
    color: '#35D6A0',
    fontSize: 28,
  },
  animeCard: {
    backgroundColor: '#151D30',
    borderRadius: 13,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  number: {
    color: '#35D6A0',
    fontSize: 14,
    fontWeight: 'bold',
    width: 48,
  },
  animeTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    flex: 1,
  },  posterImage: {
    width: 44,
    height: 64,
    borderRadius: 6,
    marginRight: 12,
  },

    footer: {
    color: '#65718A',
    textAlign: 'center',
    marginVertical: 30,
    letterSpacing: 2,
  },
});


