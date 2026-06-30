import React from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Campaign = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  badge: string;
  ctaText: string;
};

type SduiNode =
  | {
      type: 'hero';
      eyebrow: string;
      title: string;
      description: string;
    }
  | {
      type: 'campaignList';
      title: string;
      campaigns: Campaign[];
    }
  | {
      type: 'footer';
      text: string;
    };

const screenSchema: SduiNode[] = [
  {
    type: 'hero',
    eyebrow: 'SDUI CAMPAIGN DEMO',
    title: 'Kampanyalar',
    description:
      'Bu ekran kampanya kartlarını JSON schema üzerinden render ediyor. Görsel, başlık, açıklama ve buton metni schema’dan geliyor.',
  },
  {
    type: 'campaignList',
    title: 'Öne çıkan kampanyalar',
    campaigns: [
      {
        id: 'back-to-school',
        badge: 'Okula Dönüş',
        title: 'Okula Dönüş İndirimi',
        description:
          'Defter, çanta, kalem ve okul ihtiyaçlarında yeni döneme özel fırsatlar seni bekliyor.',
        imageUrl:
          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&auto=format&fit=crop',
        ctaText: 'Okul Fırsatlarını Gör',
      },
      {
        id: 'summer-sale',
        badge: 'Yaz Fırsatı',
        title: 'Yaz Ürünlerinde İndirim',
        description:
          'Plaj, tatil ve yazlık ürünlerde sezonun en avantajlı kampanyalarını keşfet.',
        imageUrl:
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop',
        ctaText: 'Yaz Kampanyasına Git',
      },
    ],
  },
  {
    type: 'footer',
    text: 'Rendered from SDUI schema • Updated with EAS Update',
  },
];

function SduiRenderer({nodes}: {nodes: SduiNode[]}) {
  return (
    <View style={styles.renderer}>
      {nodes.map((node, index) => {
        switch (node.type) {
          case 'hero':
            return (
              <View key={index} style={styles.hero}>
                <Text style={styles.eyebrow}>{node.eyebrow}</Text>
                <Text style={styles.heroTitle}>{node.title}</Text>
                <Text style={styles.heroDescription}>{node.description}</Text>
              </View>
            );

          case 'campaignList':
            return (
              <View key={index} style={styles.section}>
                <Text style={styles.sectionTitle}>{node.title}</Text>

                {node.campaigns.map(campaign => (
                  <View key={campaign.id} style={styles.campaignCard}>
                    <Image
                      source={{uri: campaign.imageUrl}}
                      style={styles.campaignImage}
                    />

                    <View style={styles.campaignContent}>
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{campaign.badge}</Text>
                      </View>

                      <Text style={styles.campaignTitle}>{campaign.title}</Text>

                      <Text style={styles.campaignDescription}>
                        {campaign.description}
                      </Text>

                      <TouchableOpacity
                        style={styles.button}
                        activeOpacity={0.85}
                        onPress={() => {
                          Alert.alert(
                            'SDUI Action',
                            `${campaign.title} aksiyonu schema üzerinden geldi.`,
                          );
                        }}>
                        <Text style={styles.buttonText}>
                          {campaign.ctaText}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            );

          case 'footer':
            return (
              <Text key={index} style={styles.footer}>
                {node.text}
              </Text>
            );

          default:
            return null;
        }
      })}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <SduiRenderer nodes={screenSchema} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF4FF',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  renderer: {
    gap: 18,
  },
  hero: {
    paddingTop: 18,
    paddingBottom: 6,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#2563EB',
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  heroDescription: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 23,
  },
  section: {
    gap: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  campaignCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 4,
  },
  campaignImage: {
    width: '100%',
    height: 170,
    backgroundColor: '#DBEAFE',
  },
  campaignContent: {
    padding: 18,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCFCE7',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginBottom: 12,
  },
  badgeText: {
    color: '#166534',
    fontSize: 12,
    fontWeight: '800',
  },
  campaignTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
  },
  campaignDescription: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 13,
    marginTop: 8,
  },
});