import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Animatable from 'react-native-animatable';

export default function HomeScreen({ navigation }: any) {

  return (
    <View style={styles.container}>
      {/* Animated welcome message */}
      <Animatable.Text 
        animation="fadeInLeft" 
        duration={2000} 
        style={styles.welcomeText}
      >
        Welcome to the app for Curly Girlies! 🎉
      </Animatable.Text>

      <Text style={styles.subText}>
        Take a survey to get your personalized hair routine!
      </Text>

      {/* Start button */}
      <TouchableOpacity 
        style={styles.button}
        onPress={() => {
          // later: navigate to survey page
          alert("Survey coming soon!");
        }}
      >
        <Text style={styles.buttonText}>Start Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdeef4', // very pale pink
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  subText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#555',
  },
  button: {
    backgroundColor: '#ffb6c1', // soft pink
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});


