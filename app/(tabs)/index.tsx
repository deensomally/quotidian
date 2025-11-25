import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type Quote = {
  id: number;
  text: string;
  author: string;
};

const quotes: Quote[] = require('@/assets/quotes.json');

const pickRandomQuote = (): Quote | null => {
  if (!quotes.length) {
    return null;
  }
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
};

export default function HomeScreen() {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(() => pickRandomQuote());

  const handleShuffle = useCallback(() => {
    setCurrentQuote(pickRandomQuote());
  }, []);

  const secondaryQuotes = useMemo(() => {
    if (!quotes.length) {
      return [];
    }
    const pool = currentQuote ? quotes.filter((q) => q.id !== currentQuote.id) : quotes;
    return pool.slice(0, 8);
  }, [currentQuote]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroHeader}>
          <ThemedText type="title" style={styles.heroTitle}>
            Daily Reflections
          </ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            Curated inspiration to keep your mind curious and steady.
          </ThemedText>
        </View>

        <LinearGradient
          colors={['#C54B8C', '#8B3CD9']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}>
          <ThemedText type="title" style={styles.quoteHeadline}>
            {currentQuote ? currentQuote.author : 'No quote found'}
          </ThemedText>

          <ThemedText style={styles.heroQuoteText}>
            {currentQuote ? `“${currentQuote.text}”` : 'Add quotes to assets/quotes.json to get started.'}
          </ThemedText>

          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <ThemedText style={styles.tagText}>Conscious</ThemedText>
            </View>
            <View style={styles.tag}>
              <ThemedText style={styles.tagText}>Sayings</ThemedText>
            </View>
          </View>

          <Pressable style={styles.button} onPress={handleShuffle}>
            <ThemedText type="defaultSemiBold" style={styles.buttonLabel}>
              New Quote
            </ThemedText>
          </Pressable>
        </LinearGradient>

        <View style={styles.sectionHeaderRow}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Library Highlights
          </ThemedText>
          <ThemedText style={styles.sectionDescription}>
            Recent thoughts pulled from your collection.
          </ThemedText>
        </View>

        <View style={styles.grid}>
          {secondaryQuotes.map((quote) => (
            <View key={quote.id} style={styles.gridCard}>
              <ThemedText style={styles.gridQuoteText}>{quote.text}</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.gridAuthor}>
                — {quote.author}
              </ThemedText>
              <View style={styles.gridTagRow}>
                <View style={styles.gridTag}>
                  <ThemedText style={styles.gridTagText}>Conscious</ThemedText>
                </View>
                <View style={styles.gridTag}>
                  <ThemedText style={styles.gridTagText}>Sayings</ThemedText>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0E111B',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 12,
    gap: 20,
  },
  heroHeader: {
    gap: 6,
  },
  heroTitle: {
    color: '#F7FAFC',
    fontSize: 28,
  },
  heroSubtitle: {
    color: '#A0AEC0',
    fontSize: 14,
  },
  heroCard: {
    borderRadius: 24,
    padding: 24,
    gap: 16,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 12,
  },
  quoteHeadline: {
    color: '#FDFEFF',
    fontSize: 22,
  },
  heroQuoteText: {
    color: '#FDFEFF',
    fontSize: 16,
    lineHeight: 24,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  tagText: {
    color: '#FDFEFF',
    fontSize: 12,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: '#F25F4C',
  },
  buttonLabel: {
    color: '#0E111B',
    fontSize: 16,
  },
  sectionHeaderRow: {
    gap: 6,
  },
  sectionTitle: {
    color: '#F7FAFC',
    fontSize: 18,
  },
  sectionDescription: {
    color: '#94A3B8',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCard: {
    flexBasis: '48%',
    backgroundColor: '#1B1F2A',
    borderRadius: 18,
    padding: 16,
    gap: 12,
  },
  gridQuoteText: {
    color: '#E2E8F0',
    fontSize: 14,
    lineHeight: 20,
  },
  gridAuthor: {
    color: '#A5B4FC',
    fontSize: 12,
    alignSelf: 'flex-end',
  },
  gridTagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#2D3142',
  },
  gridTagText: {
    color: '#CBD5F5',
    fontSize: 10,
  },
});