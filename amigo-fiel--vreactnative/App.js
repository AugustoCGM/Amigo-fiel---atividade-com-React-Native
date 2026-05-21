{/* Essa é uma versão simplificada e adapada com React Native de um projeto nosso do período passado,
 elaborado para a cadeira de Web coding */}

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  Image, 
  StyleSheet, 
  ScrollView,
  TouchableOpacity, 
  Linking          
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  return (
    <ScrollView style={styles.body}>
      {/* Topo */}
      <View style={styles.header}>
        {/* Linkei o nosso repositório com o projeto original na logo, então é só apertar nela caso queira ver ele */}
        <TouchableOpacity onPress={() => Linking.openURL('https://augustocgm.github.io/Amigo-fiel/')}>
          <Image 
            source={require('./logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Menu Horizontal */}
      <View style={styles.nav}>
        <Text style={styles.navItem}>Início</Text>
        <Text style={styles.navItem}>Sobre</Text>
        <Text style={styles.navItem}>Contato</Text>
      </View>

      <View style={styles.main}>
        
        {/* Título*/}
        <View style={styles.sectionHeader}>
          <Text style={styles.h2}>Encontre seu amigo</Text>
          <View style={styles.h2Border} />
        </View>

        {/* Cards de seleção (eles não funcionam) */}
        <View style={styles.filtrosContainer}>
          {/* Cd 1 */}
          <View style={styles.cardFiltro}>
            <View style={styles.iconeCirculo}>
              <Text style={styles.emoji}>🐶</Text>
            </View>
            <Text style={styles.textoFiltro}>Cães</Text>
          </View>
          
          {/* Cd 2 */}
          <View style={styles.cardFiltro}>
            <View style={styles.iconeCirculo}>
              <Text style={styles.emoji}>🐱</Text>
            </View>
            <Text style={styles.textoFiltro}>Gatos</Text>
          </View>
        </View>

        {/* Card do rouba goiaba */}
        <View style={styles.cardPet}>
          <Image
            source={{ uri: 'https://www.adoropets.com.br/wp-content/uploads/2020/05/cachorro-pode-comer-goiaba.jpg' }}
            style={styles.petImg}
          />
          <Text style={styles.petNome}>Rouba goiaba</Text>
          <Text style={styles.petInfo}>Cão • 2 anos</Text>
        </View>

        {/* Formulário */}
        <View style={styles.sectionContato}>
          <Text style={styles.h3}>Entre em Contato</Text>
          
          <Text style={styles.label}>Nome Completo:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>E-mail:</Text>
          <TextInput
            style={styles.input}
            placeholder="exemplo@email.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          {/* O Botão */}
          <View style={styles.btnContainer}>
            <Button 
              title="Enviar Mensagem" 
              color="#593695" 
              onPress={() => alert('Ótima escolha! Entraremos em contato.')} 
            />
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

 {/* Estilos */}
const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingBottom: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(89, 54, 149, 0.2)',
  },
  logo: {
    width: 250,
    height: 100,
    marginBottom: 5,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 25,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  navItem: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
  },
  main: {
    padding: 20,
    alignItems: 'center',
  },
  sectionHeader: {
    marginBottom: 20,
    alignItems: 'center',
  },
  h2: {
    fontSize: 20,
    fontWeight: '800',
    color: '#593695',
  },
  h2Border: {
    height: 3,
    backgroundColor: '#FFC107',
    width: '60%',
    marginTop: 4,
  },
  filtrosContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 30,
  },
  cardFiltro: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    minWidth: 90,
  },
  iconeCirculo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#593695',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 24,
  },
  textoFiltro: {
    fontWeight: 'bold',
    color: '#593695',
  },
  cardPet: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    width: '100%',
    maxWidth: 300,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  petImg: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 15,
  },
  petNome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#593695',
    marginBottom: 4,
  },
  petInfo: {
    fontSize: 16,
    color: '#666666',
  },
  sectionContato: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  h3: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#593695',
    marginBottom: 15,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555555',
    marginBottom: 5,
  },
  input: {
    borderWidth: 2,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  btnContainer: {
    marginTop: 10,
    borderRadius: 30, 
    overflow: 'hidden',
  }
});