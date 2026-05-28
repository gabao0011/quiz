/*useState é uma ferramenta que cria memória
  quando o valor muda, a tela atualiza
  automaticamente
*/
import React, { useState } from 'react';

//View -> é como uma caixa que organiza os elementos
//Text -> único jeito de mostrar texto na tela
//TouchableOpacity -> botão que podemos personalizar
//StyleSheet -> onde criamos os estilos (css sem js)
//Animated -> permite criar animações suaves
//Easing -> controla o ritmo das animações

import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated, 
  Easing 
} from 'react-native';

//Banco de perguntas
//uma lista (array) de objetos
//Cada objeto é uma pergunta com suas opções de resposta e a resposta correta
//⚛️💛🪝🏷️🧠🧩📦⚡🔄✍️
const PERGUNTAS = [
  {
    pergunta:'Qual empresa criou a React?',
    opcoes:[ 'Google', 'Meta', 'Microsoft', 'Apple' ],
    correta: 'Meta',
    emoji: '⚛️'
  },
  {
    pergunta:'Qual linguagem é usada para criar aplicativos React Native?',
    opcoes:[ 'Java', 'Swift', 'JavaScript', 'Python' ],
    correta: 'JavaScript',
    emoji: '💛'
  },
  {
    pergunta:'Qual o hook usam para criar estado?',
    opcoes:['Props', 'Hooks', 'Estado(State)', 'Componentes'],
    correta: 'Estado(State)',
    emoji: '🪝'
  },
  {
    pergunta:'O que JSX significa?',
    opcoes:['Java Style Extension', 'JavaScript XML', 'JSON Syntax Extra', 'Just Some Example'],
    correta: 'JavaScript XML',
    emoji: '🏷️'
  },
  {
  pergunta:'O que é um componente no React?',
    opcoes:['Banco de Dados', 'Pedaço Reutilizavel de Tela', 'Servidor', 'Arquivo CSS'],
    correta: 'Pedaço Reutilizavel de Tela',
    emoji: '🧠'
  },
  {
    pergunta: 'O que é um componente no React?',
    opcoes: ['Um banco de dados', 'Um pedaço reutilizável da tela', 'Um servidor', 'Um arquivo CSS'],
    correta: 'Um pedaço reutilizável da tela',
    emoji: '🧩',
  },
  {
    pergunta: 'Como passamos informações para um componente filho?',
    opcoes: ['useState', 'Props', 'StyleSheet', 'import'],
    correta: 'Props',
    emoji: '📦',
  },
  {
    pergunta: 'Qual hook executa algo quando a tela carrega?',
    opcoes: ['useState', 'useRef', 'useEffect', 'useContext'],
    correta: 'useEffect',
    emoji: '⚡',
  },
  {
    pergunta: 'O que o .map() faz em um array?',
    opcoes: ['Apaga os itens', 'Encontra um item', 'Percorre e transforma cada item', 'Ordena a lista'],
    correta: 'Percorre e transforma cada item',
    emoji: '🔄',
  },
  {
    pergunta: 'No React Native, qual componente usamos para mostrar texto?',
    opcoes: ['Label', 'p', 'Text', 'span'],
    correta: 'Text',
    emoji: '✍️',
  },
];