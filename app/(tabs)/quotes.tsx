import { FlatList, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type Quote = {
  id: number;
  text: string;
  author: string;
};

const quotes: Quote[] = require('@/assets/quotes.json');

export default function QuotesScreen() {
  return (
    <ThemedView style={styles.screen}>
      <ThemedText type="title" style={styles.heading}>
        All Quotes
      </ThemedText>
      <ThemedText style={styles.description}>
        Scroll through your entire collection. Add more lines to assets/quotes.json whenever you
        like—the list will update automatically.
      </ThemedText>

      <FlatList
        data={quotes}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <ThemedView style={styles.separator} />}
        renderItem={({ item }) => (
          <ThemedView style={styles.quoteRow}>
            <ThemedText style={styles.quoteText}>{item.text}</ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.quoteAuthor}>
              — {item.author}
            </ThemedText>
          </ThemedView>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  heading: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 40,
  },
  quoteRow: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    gap: 8,
  },
  quoteText: {
    fontSize: 16,
    lineHeight: 22,
  },
  quoteAuthor: {
    alignSelf: 'flex-end',
  },
  separator: {
    height: 12,
  },
});