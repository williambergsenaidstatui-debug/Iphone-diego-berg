import { useState } from 'react';
import { Image, Linking, Modal, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const sidebarColor = '#07bebb';
const textColor = 'white';

const links = [
  { label: 'Início', route: '/inicio', icon: 'home-outline' },
  { label: 'Favoritos', route: '/favoritos', icon: 'heart-outline' },
  { label: 'Serviços', route: '/servicos', icon: 'paw-outline' },
  { label: 'Agendamentos', route: '/agendamentos', icon: 'calendar-outline' },
  { label: 'Perfil', route: '/perfil', icon: 'person-outline' },
  { label: 'Configurações', route: '/perfil', icon: 'settings-outline' },
  { label: 'Sobre', action: 'about', icon: 'information-circle-outline' },
];

// Dados do usuário (você pode substituir com dados reais do seu contexto/auth)
const userData = {
  name: 'João Silva',
  email: 'joao.silva@email.com',
  photo: 'https://ui-avatars.com/api/?name=João+Silva&background=07bebb&color=fff&size=100', // Avatar gerado
};

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const { height, width } = useWindowDimensions();

  function navigate(route) {
    setOpen(false);
    router.push(route);
  }

  function handleLinkPress(link) {
    if (link.action === 'about') {
      setOpen(false);
      setAboutOpen(true);
      return;
    }

    navigate(link.route);
  }

  return (
    <View pointerEvents="box-none" style={styles.container}>
      <Pressable style={styles.menuButton} onPress={() => setOpen(true)}>
        <Ionicons name="menu" size={28} color="#131516" />
      </Pressable>

      {open && (
        <View style={[styles.overlay, { height, width }]}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />

          <View style={[styles.sidebar, { height }]}>
            <View style={styles.header}>
              <Text style={styles.title}>Menu</Text>
              <Pressable style={styles.closeButton} onPress={() => setOpen(false)}>
                <Ionicons name="close" size={26} color={textColor} />
              </Pressable>
            </View>

            {/* Perfil do Usuário */}
            <View style={styles.userProfile}>
              <Image
                source={{ uri: userData.photo }}
                style={styles.userPhoto}
              />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{userData.name}</Text>
                <Text style={styles.userEmail}>{userData.email}</Text>
              </View>
            </View>

            {/* Links de Navegação */}
            <View style={styles.links}>
              {links.map((link) => (
                <Pressable
                  key={`${link.label}-${link.route ?? link.action}`}
                  style={styles.link}
                  onPress={() => handleLinkPress(link)}
                >
                  <Ionicons name={link.icon} size={22} color={textColor} />
                  <Text style={styles.linkText}>{link.label}</Text>
                </Pressable>
              ))}
            </View>

            {/* Footer com Sair */}
            <View style={styles.footer}>
              <Pressable style={styles.exitLink} onPress={() => setOpen(false)}>
                <Ionicons name="log-out-outline" size={22} color={textColor} />
                <Text style={styles.linkText}>Sair</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}

      <Modal
        animationType="fade"
        transparent
        visible={aboutOpen}
        onRequestClose={() => setAboutOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.aboutCard}>
            <Pressable style={styles.modalCloseButton} onPress={() => setAboutOpen(false)}>
              <Ionicons name="close" size={24} color="#313943" />
            </Pressable>

            <Text style={styles.aboutTitle}>Sobre</Text>
            <Text style={styles.aboutText}>
              Aplicativo desenvolvido pela{' '}
              <Text
                style={styles.aboutLink}
                onPress={() => Linking.openURL('https://brasildash.com.br')}
              >
                Brasil Dash
              </Text>
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 1000,
  },
  menuButton: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 24,
    height: 44,
    justifyContent: 'center',
    left: 16,
    position: 'absolute',
    top: 36,
    width: 44,
  },
  overlay: {
    flexDirection: 'row',
    left: 0,
    position: 'absolute',
    top: 0,
    zIndex: 1001,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  sidebar: {
    backgroundColor: sidebarColor,
    justifyContent: 'space-between',
    left: 0,
    paddingBottom: 28,
    paddingHorizontal: 22,
    paddingTop: 42,
    position: 'absolute',
    top: 0,
    width: 270,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    color: textColor,
    fontSize: 24,
    fontWeight: '700',
  },
  closeButton: {
    padding: 4,
  },
  userProfile: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 24,
    padding: 12,
  },
  userPhoto: {
    borderRadius: 30,
    height: 50,
    marginRight: 12,
    width: 50,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: textColor,
    fontSize: 16,
    fontWeight: '700',
  },
  userEmail: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    marginTop: 2,
  },
  links: {
    flex: 1,
    gap: 4,
  },
  link: {
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 8,
    paddingVertical: 13,
  },
  footer: {
    borderTopColor: 'rgba(255, 255, 255, 0.35)',
    borderTopWidth: 1,
    paddingTop: 18,
  },
  exitLink: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 8,
  },
  linkText: {
    color: textColor,
    fontSize: 17,
    fontWeight: '600',
  },
  modalOverlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  aboutCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    maxWidth: 360,
    padding: 24,
    width: '100%',
  },
  modalCloseButton: {
    alignSelf: 'flex-end',
    padding: 2,
  },
  aboutTitle: {
    color: '#1f2937',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  aboutText: {
    color: '#313943',
    fontSize: 16,
    lineHeight: 24,
  },
  aboutLink: {
    color: sidebarColor,
    fontWeight: '700',
  },
});
