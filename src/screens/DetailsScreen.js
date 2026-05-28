import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { TouchableOpacity, Linking } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../Context/ThemeContext';
export default function DetailsScreen({ route }) {
  const { meal } = route.params;
  const [mealDetails, setMealDetails] = useState(null);
  const {dark,ToglleTheme}=useContext(ThemeContext)
  useEffect(() => {
    async function fetchMeal() {
      try {
        const response = await api.get(`lookup.php?i=${meal.idMeal}`);
        setMealDetails(response.data.meals[0]);
      } catch (error) {
        console.log(error);
      }
    }
    fetchMeal();
  }, []);
  if (!mealDetails) {
    return (
      <View style={styles.loader}>
        <Text>Loading...</Text>
      </View>
    );
  }
  const getYoutubeId = (url) => {
    if (!url) return null;
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };
  const hasVideo = mealDetails.strYoutube && mealDetails.strYoutube.length > 0;
  const youtubeId = hasVideo ? getYoutubeId(mealDetails.strYoutube) : null;
  const youtubeThumbnail = youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : null;
  const openYouTube = () => {
    if (hasVideo) {
      Linking.openURL(mealDetails.strYoutube);
    }
  };
  const getIngredients = () => {
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = mealDetails[`strIngredient${i}`];
      const measure = mealDetails[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push({
          name: ingredient,
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };
const getInstructionSteps = () => {

  let instructions =
    mealDetails.strInstructions || '';

  instructions = instructions
    .replace(/\r\n/g, '\n')
    .replace(/\s+/g, ' ')
    .trim();

  // =========================
  // CAS 1 : Step 1 / Step 2
  // =========================

  const stepRegex =
    /step\s*(\d+)\s*[:\-]?\s*(.*?)(?=step\s*\d+|$)/gi;

  const stepResults = [];

  let match;

  while ((match = stepRegex.exec(instructions)) !== null) {

    const stepNumber = match[1];

    const text = match[2].trim();

    if (text.length > 0) {

      stepResults.push(
        `Step ${stepNumber}: ${text}`
      );
    }
  }

  if (stepResults.length > 0) {
    return stepResults;
  }

  // =========================
  // CAS 2 : 1. 2. 3.
  // =========================

  const numberedRegex =
    /\d+\.\s*([\s\S]*?)(?=\d+\.|$)/g;

  const numberedSteps = [];

  let numberedMatch;

  while (
    (numberedMatch =
      numberedRegex.exec(instructions)) !== null
  ) {

    const text =
      numberedMatch[1].trim();

    if (text.length > 0) {

      numberedSteps.push(text);
    }
  }

  if (numberedSteps.length > 0) {
    return numberedSteps;
  }

  // =========================
  // CAS 3 : phrases normales
  // =========================

  return instructions
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
};
  const ingredients = getIngredients();
  const instructionSteps = getInstructionSteps();
  return (
    <ScrollView style={dark? styles.container_dark:styles.container} showsVerticalScrollIndicator={false}>
      {hasVideo && youtubeThumbnail ? (
        <TouchableOpacity onPress={openYouTube} activeOpacity={0.9}>
          <View style={styles.videoContainer}>
            <Image source={{ uri: youtubeThumbnail }} style={styles.videoThumbnail} />
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
            <View style={dark ?styles.watchTag_dark:styles.watchTag}>
              <Text style={styles.watchTagText}>Watch on YouTube</Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <Image source={{ uri: mealDetails.strMealThumb }} style={styles.image} />
      )}
      <View style={styles.content}>
        <Text style={dark?styles.title_dark:styles.title}>
          {mealDetails.strMeal}
        </Text>
        <View style={styles.row}>
          <View style={dark?styles.card_dark:styles.card}>
            <Text style={dark?styles.cardLabel_dark:styles.cardLabel}>Category</Text>
            <Text style={dark?styles.cardValue_dark:styles.cardValue}>{mealDetails.strCategory}</Text>
          </View>
          <View style={dark?styles.card_dark:styles.card}>
            <Text style={dark?styles.cardLabel_dark:styles.cardLabel}>Area</Text>
            <Text style={dark?styles.cardValue_dark:styles.cardValue}>{mealDetails.strArea}</Text>
          </View>
        </View>
        <Text style={dark?styles.sectionTitle_dark:styles.sectionTitle}>Ingredients</Text>
        <View style={dark?styles.ingredientsBox_dark:styles.ingredientsBox}>
          {ingredients.map((ing, index) => (
            <View key={index} style={dark?styles.ingredientRow_dark:styles.ingredientRow}>
              <Text style={dark?styles.bulletPoint_dark:styles.bulletPoint}>•</Text>
              <Text style={dark?styles.ingredientName_dark:styles.ingredientName}>{ing.name}</Text>
              <Text style={dark?styles.ingredientMeasure_dark:styles.ingredientMeasure}>{ing.measure}</Text>
            </View>
          ))}
        </View>
        <Text style={dark?styles.sectionTitle_dark:styles.sectionTitle}>Instructions</Text>
        <View style={dark?styles.instructionsBox_dark:styles.instructionsBox}>
          {instructionSteps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={dark?styles.circleNumber_dark:styles.circleNumber}>
                <Text style={dark?styles.circleNumberText_dark:styles.circleNumberText}>
                  {index + 1}
                </Text>
              </View>
              <Text style={dark?styles.stepText_dark:styles.stepText}>
                {step}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f6f6' },
  container_dark: { flex: 1, backgroundColor: '#060606' },
  loader: {flex: 1,justifyContent: 'center',alignItems: 'center'},
  image: {width: '100%',height: 260,borderBottomLeftRadius: 25,borderBottomRightRadius: 25},
  videoContainer: { position: 'relative', width: '100%', height: 260 },
  videoThumbnail: { width: '100%', height: '100%', borderBottomLeftRadius: 25, borderBottomRightRadius: 25 },
  playButton: {position: 'absolute',top: '50%',left: '50%',transform: [{ translateX: -30 }, { translateY: -30 }],width: 60,height: 60,borderRadius: 30,backgroundColor: 'rgba(255,255,255,0.9)',justifyContent: 'center', alignItems: 'center'},
  playIcon: { fontSize: 24, color: '#ff0000', marginLeft: 4 },
  watchTag: {position: 'absolute',bottom: 16,right: 16,backgroundColor: 'rgba(0,0,0,0.7)',paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20},
  watchTagText: { color: '#000', fontSize: 12, fontWeight: 'bold' },
  watchTag_dark: {position: 'absolute',bottom: 16,right: 16,backgroundColor: 'rgba(249, 236, 236, 0.99)',paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20},
  content: { padding: 15},
  title: { fontSize: 26,fontWeight: 'bold',marginVertical: 10,color: '#1a1a1a'},
 title_dark: { fontSize: 26,fontWeight: 'bold',marginVertical: 10,color: '#FaFaFa'},
  row: { flexDirection: 'row',justifyContent: 'space-between',marginBottom: 20},
  card: {flex: 1,backgroundColor: '#fff',padding: 12,marginHorizontal: 5,borderRadius: 12,elevation: 3},
  card_dark: {flex: 1,backgroundColor: '#525151',padding: 12,marginHorizontal: 5,borderRadius: 12,elevation: 3},
  cardLabel: {fontSize: 12,color: 'gray',textTransform: 'uppercase'},
  cardValue: {fontSize: 16,fontWeight: 'bold',marginTop: 4,color: '#1a1a1a'},
cardLabel_dark: {fontSize: 12,color: '#f80808',textTransform: 'uppercase'},
  cardValue_dark: {fontSize: 16,fontWeight: 'bold',marginTop: 4,color: '#fafafa'},
   sectionTitle: { fontSize: 20,fontWeight: 'bold',marginBottom: 12,marginTop: 10,color: '#1a1a1a'},
  sectionTitle_dark: { fontSize: 20,fontWeight: 'bold',marginBottom: 12,marginTop: 10,color: '#fafafa'},
  ingredientsBox: {backgroundColor: '#fff',padding: 15,borderRadius: 12,elevation: 2,marginBottom: 20},
  ingredientRow: {flexDirection: 'row',alignItems: 'center',paddingVertical: 8,borderBottomWidth: 1, borderBottomColor: '#f0f0f0'},
ingredientsBox_dark: {backgroundColor: '#525151',padding: 15,borderRadius: 12,elevation: 2,marginBottom: 20},
  ingredientRow_dark: {flexDirection: 'row',alignItems: 'center',paddingVertical: 8,borderBottomWidth: 1, borderBottomColor: '#0f0f0f'},
  bulletPoint: {fontSize: 16,marginRight: 10,fontWeight: 'bold'},
  bulletPoint_dark: {fontSize: 16,marginRight: 10,fontWeight: 'bold',color:'#fff'},
  ingredientName: { flex: 2,fontSize: 15,color: '#333'},
  ingredientMeasure: {flex: 1,fontSize: 15,color: '#666',textAlign: 'right'},
  instructionsBox: {backgroundColor: '#fff',padding: 15,borderRadius: 12,elevation: 2,marginBottom: 30},
  ingredientName_dark: { flex: 2,fontSize: 15,color: '#e3e0e0'},
  ingredientMeasure_dark: {flex: 1,fontSize: 15,color: '#ded2d2',textAlign: 'right'},
  instructionsBox_dark: {backgroundColor: '#525151',padding: 15,borderRadius: 12,elevation: 2,marginBottom: 30},
  stepRow: {flexDirection: 'row',alignItems: 'flex-start',marginBottom: 15},
   circleNumber: {width: 28,height: 28,borderRadius: 14,backgroundColor: '#1a1a1a',justifyContent: 'center', alignItems: 'center',marginRight: 12, marginTop: 2},
  circleNumber_dark: {width: 28,height: 28,borderRadius: 14,backgroundColor: '#fafafa',justifyContent: 'center', alignItems: 'center',marginRight: 12, marginTop: 2},
circleNumberText: {color: '#fff',fontSize: 13,fontWeight: 'bold'},
circleNumberText_dark: {color: '#000',fontSize: 13,fontWeight: 'bold'},
  stepText: {flex: 1,fontSize: 15,lineHeight: 22,color: '#333'},
   stepText_dark: {flex: 1,fontSize: 15,lineHeight: 22,color: '#f5f3f3'},
  videoLinkBox: {backgroundColor: '#fff',padding: 15,borderRadius: 12,marginBottom: 20,elevation: 2},
videoLink: { color: '#e63946', fontSize: 16, fontWeight: 'bold',
  marginTop: 5
}
});