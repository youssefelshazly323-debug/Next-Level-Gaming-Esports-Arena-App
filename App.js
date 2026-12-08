import React, { useState } from 'react';
import {
  Image,
  Linking,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { items } from './data';

const C = {
  bg: '#0D0B1E',
  panel: '#17143A',
  panelLight: '#211B4B',
  violet: '#7C3CFF',
  cyan: '#00E5FF',
  pink: '#FF2E88',
  text: '#ECEAFF',
  muted: '#B9B5D2',
  line: '#30285D',
};

const money = (amount) => {
  const [whole, cents] = Number(amount).toFixed(2).split('.');
  return 'R' + whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ',' + cents;
};

const heroImage = require('./assets/arena.jpg');

export default function App() {
  const [screen, setScreen] = useState({ name: 'home', id: null });
  const [selected, setSelected] = useState([]);
  const go = (name, id = null) => setScreen({ name, id });
  const tabs = [
    ['home', '⌂', 'Home'],
    ['packages', '▦', 'Explore'],
    ['fees', '+', 'Quote'],
    ['about', 'i', 'About'],
    ['contact', '☎', 'Contact'],
  ];
  const active = screen.name === 'details' ? 'packages' : screen.name;

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.panel} />
      <View style={s.header}>
        <Image source={require('./logo.png')} style={s.logoImg} resizeMode="contain" />
        <View style={s.avatar}><Text style={s.avatarText}>NL</Text></View>
      </View>
      <ScrollView
        key={screen.name}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {screen.name === 'home' && <Home go={go} />}
        {screen.name === 'about' && <About />}
        {screen.name === 'packages' && <Packages go={go} />}
        {screen.name === 'details' && (
          <Details
            id={screen.id}
            go={go}
            selected={selected}
            setSelected={setSelected}
          />
        )}
        {screen.name === 'fees' && (
          <Fees selected={selected} setSelected={setSelected} />
        )}
        {screen.name === 'contact' && <Contact />}
      </ScrollView>
      <View style={s.tabBar}>
        {tabs.map(([name, icon, label]) => (
          <TouchableOpacity
            key={name}
            style={s.tab}
            onPress={() => go(name)}
            accessibilityRole="button"
            accessibilityLabel={label}
          >
            <Text style={[s.tabIcon, active === name && s.activeTabIcon]}>{icon}</Text>
            <Text style={[s.tabText, active === name && s.activeTabText]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

function Eyebrow({ children }) {
  return <Text style={s.eyebrow}>{children}</Text>;
}

function Home({ go }) {
  return (
    <View>
      <Eyebrow>JOHANNESBURG'S GAMING DESTINATION</Eyebrow>
      <Text style={s.hero}>Play beyond</Text>
      <Text style={[s.hero, s.heroAccent]}>the ordinary.</Text>
      <Text style={s.body}>
        Bring your crew together for PC gaming, esports, VR, racing and
        escape-room challenges, plus birthday parties and team events.
      </Text>
      <Image source={heroImage} style={s.heroImage} />
      <View style={s.buttonRow}>
        <TouchableOpacity style={[s.button, s.primaryButton]} onPress={() => go('packages')}>
          <Text style={s.buttonText}>Explore experiences</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.button, s.outlineButton]} onPress={() => go('fees')}>
          <Text style={[s.buttonText, s.cyanText]}>Build your quote</Text>
        </TouchableOpacity>
      </View>
      <View style={s.chipRow}>
        {['PC & Console', 'Virtual Reality', 'Esports'].map((label) => (
          <TouchableOpacity key={label} style={s.homeChip} onPress={() => go('packages')}>
            <Text style={s.chipText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function About() {
  return (
    <View>
      <Eyebrow>OUR STORY & HISTORY</Eyebrow>
      <Text style={s.pageTitle}>Created by gamers, for everyone.</Text>
      <Image source={heroImage} style={s.aboutImage} />
      <Text style={s.body}>
        Founded in Johannesburg in 2023 by Jason Naidoo, Next Level brings
        casual players, esports teams, schools and businesses together.
      </Text>
      <InfoCard title="Our vision">
        To be one of South Africa's most welcoming gaming destinations.
      </InfoCard>
      <InfoCard title="Our mission">
        Quality equipment, fair competition and a place to connect.
      </InfoCard>
      <InfoCard title="Our goals">
        Host memorable tournaments, parties and team experiences for every
        level of player.
      </InfoCard>
    </View>
  );
}

function Packages({ go }) {
  const [filter, setFilter] = useState('All');
  const [showPriceTable, setShowPriceTable] = useState(false);
  const filters = ['All', 'Packages', 'Experiences'];
  const shown = items.filter((item) => {
    if (filter === 'All') return true;
    return filter === 'Packages' ? item.type === 'Package' : item.type === 'Experience';
  });

  return (
    <View>
      <Eyebrow>CHOOSE YOUR ADVENTURE</Eyebrow>
      <Text style={s.pageTitle}>Play your way.</Text>
      <View style={s.chipRow}>
        {filters.map((label) => (
          <TouchableOpacity
            key={label}
            style={[s.filterChip, filter === label && s.filterChipActive]}
            onPress={() => setFilter(label)}
          >
            <Text style={[s.chipText, filter === label && s.filterTextActive]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {shown.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={s.packageCard}
          onPress={() => go('details', item.id)}
          accessibilityRole="button"
          accessibilityLabel={'View ' + item.name}
        >
          <Image source={item.image} style={s.packageImage} />
          <View style={s.packageCopy}>
            <Text style={s.packageName}>{item.shortName || item.name}</Text>
            <Text style={s.packageDescription} numberOfLines={1}>{item.shortDescription}</Text>
          </View>
          <Text style={s.packagePrice}>{money(item.price).replace(',00', '')}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={s.priceTableToggle}
        onPress={() => setShowPriceTable(!showPriceTable)}
        accessibilityRole="button"
        accessibilityState={{ expanded: showPriceTable }}
      >
        <Text style={s.priceTableToggleText}>
          {showPriceTable ? 'Hide price table' : 'View price table'}  ▾
        </Text>
      </TouchableOpacity>
      {showPriceTable && (
        <View style={s.priceTable}>
          <View style={[s.priceTableRow, s.priceTableHeader]}>
            <Text style={[s.priceTableCell, s.priceTableName, s.priceTableHeaderText]}>Experience</Text>
            <Text style={[s.priceTableCell, s.priceTableType, s.priceTableHeaderText]}>Type</Text>
            <Text style={[s.priceTableCell, s.priceTableFee, s.priceTableHeaderText]}>Fee</Text>
          </View>
          {shown.map((item) => (
            <View key={item.id} style={s.priceTableRow}>
              <Text style={[s.priceTableCell, s.priceTableName]}>{item.name}</Text>
              <Text style={[s.priceTableCell, s.priceTableType]}>{item.type}</Text>
              <Text style={[s.priceTableCell, s.priceTableFee]}>{money(item.price).replace(',00', '')}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

function Details({ id, go, selected, setSelected }) {
  const item = items.find((entry) => entry.id === id);
  if (!item) {
    return (
      <View>
        <Text style={s.pageTitle}>Experience not found</Text>
        <TouchableOpacity style={s.button} onPress={() => go('packages')}>
          <Text style={s.buttonText}>Back to explore</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const addToQuote = () => {
    if (!selected.includes(item.id)) setSelected([...selected, item.id]);
    go('fees');
  };

  return (
    <View>
      <Image source={item.image} style={s.detailImage} />
      <View style={s.experienceTag}><Text style={s.experienceTagText}>{item.type.toUpperCase()}</Text></View>
      <Text style={s.pageTitle}>{item.name}</Text>
      <Text style={s.body}>{item.purpose}</Text>
      <Text style={s.detailPrice}>{money(item.price)}</Text>
      <View style={s.includedCard}>
        <Text style={s.cardTitle}>What's included</Text>
        {item.includes.map((feature) => (
          <Text key={feature} style={s.includedLine}>•  {feature}</Text>
        ))}
      </View>
      <TouchableOpacity style={[s.button, s.primaryButton, s.addButton]} onPress={addToQuote}>
        <Text style={s.buttonText}>Add to your quote</Text>
      </TouchableOpacity>
    </View>
  );
}

function Fees({ selected, setSelected }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contactTime, setContactTime] = useState('');
  const [timeMenuOpen, setTimeMenuOpen] = useState(false);
  const [error, setError] = useState('');
  const [quote, setQuote] = useState(null);
  const [thanks, setThanks] = useState('');

  const toggle = (id) => {
    setSelected(selected.includes(id)
      ? selected.filter((selectedId) => selectedId !== id)
      : [...selected, id]);
    setQuote(null);
    setThanks('');
    setError('');
  };

  const calculate = () => {
    if (selected.length === 0) {
      setQuote(null);
      setError('Choose at least one package or experience to calculate your estimate.');
      return null;
    }
    const chosenItems = items.filter((item) => selected.includes(item.id));
    const subtotal = chosenItems.reduce((sum, item) => sum + item.price, 0);
    const rate = selected.length === 1 ? 0 : selected.length === 2 ? 0.05 : selected.length === 3 ? 0.1 : 0.15;
    const discount = subtotal * rate;
    const discountedSubtotal = subtotal - discount;
    const vat = discountedSubtotal * 0.15;
    const estimate = { subtotal, rate, discount, vat, total: discountedSubtotal + vat };
    setQuote(estimate);
    setError('');
    return estimate;
  };

  const requestConsultant = async () => {
    setThanks('');
    if (!/^[A-Za-z' -]{2,}$/.test(name.trim())) {
      setError('Enter your name using at least two letters.');
      return;
    }
    if (!/^0\d{9}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit South African phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (!contactTime) {
      setError('Choose a preferred time for us to contact you.');
      return;
    }
    const estimate = calculate();
    if (!estimate) return;
    const chosenNames = items
      .filter((item) => selected.includes(item.id))
      .map((item) => item.name)
      .join(', ');
    const subject = encodeURIComponent('Gaming arena booking request');
    const message = encodeURIComponent(
      'Name: ' + name.trim() +
      '\nPhone: ' + phone.trim() +
      '\nEmail: ' + email.trim() +
      '\nPreferred contact time: ' + contactTime +
      '\nSelected experiences: ' + chosenNames +
      '\nSubtotal: ' + money(estimate.subtotal) +
      '\nDiscount: ' + money(estimate.discount) +
      '\nVAT: ' + money(estimate.vat) +
      '\nEstimated total: ' + money(estimate.total)
    );
    try {
      await Linking.openURL('mailto:info@nextlevelarena.co.za?subject=' + subject + '&body=' + message);
      setThanks('Your email draft is open. Review it and send it to confirm your request.');
    } catch {
      setError('Could not open your email app. Please email info@nextlevelarena.co.za directly.');
    }
  };

  return (
    <View>
      <Eyebrow>PLAN YOUR VISIT</Eyebrow>
      <Text style={s.pageTitle}>Your game-day quote</Text>
      <Text style={s.body}>Choose experiences and see your estimate, including discounts and VAT.</Text>
      <View style={s.selectionList}>
        {items.map((item) => {
          const checked = selected.includes(item.id);
          return (
            <TouchableOpacity
              key={item.id}
              style={s.selectionRow}
              onPress={() => toggle(item.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked }}
            >
              <View style={[s.checkbox, checked && s.checkboxChecked]}>
                {checked && <Text style={s.checkboxTick}>✓</Text>}
              </View>
              <Text style={s.selectionName}>{item.shortName || item.name}</Text>
              <Text style={s.selectionPrice}>{money(item.price).replace(',00', '')}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity style={[s.button, s.outlineButton, s.calculateButton]} onPress={calculate}>
        <Text style={[s.buttonText, s.cyanText]}>Calculate estimate</Text>
      </TouchableOpacity>
      {quote && (
        <View style={s.estimateCard}>
          <Eyebrow>ESTIMATE</Eyebrow>
          <EstimateRow label="Subtotal" value={money(quote.subtotal)} />
          <EstimateRow label={'Discount (' + quote.rate * 100 + '%)'} value={'-' + money(quote.discount)} />
          <EstimateRow label="VAT (15%)" value={money(quote.vat)} />
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Total</Text>
            <Text style={s.totalValue}>{money(quote.total)}</Text>
          </View>
          <Text style={s.quoteNote}>Quote only, not a formal invoice. Your final invoice will be confirmed by our team.</Text>
        </View>
      )}
      <Text style={s.sectionTitle}>Request a consultant</Text>
      <Text style={s.body}>Share your contact details and we'll help confirm your booking.</Text>
      <TextInput
        style={s.input}
        placeholder="Full name"
        placeholderTextColor={C.muted}
        value={name}
        onChangeText={setName}
        accessibilityLabel="Full name"
      />
      <TextInput
        style={s.input}
        placeholder="Phone (e.g. 0115550123)"
        placeholderTextColor={C.muted}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        accessibilityLabel="Phone number"
      />
      <TextInput
        style={s.input}
        placeholder="Email address"
        placeholderTextColor={C.muted}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        accessibilityLabel="Email address"
      />
      <Dropdown
        label="Preferred contact time"
        value={contactTime || 'Choose a time'}
        options={['Morning', 'Afternoon', 'Evening']}
        open={timeMenuOpen}
        setOpen={setTimeMenuOpen}
        onPick={(value) => { setContactTime(value); setError(''); }}
      />
      {error !== '' && <Text style={s.error} accessibilityRole="alert">{error}</Text>}
      <TouchableOpacity style={[s.button, s.primaryButton]} onPress={requestConsultant}>
        <Text style={s.buttonText}>Request a consultant</Text>
      </TouchableOpacity>
      {thanks !== '' && <Text style={s.success} accessibilityRole="alert">{thanks}</Text>}
    </View>
  );
}

function Contact() {
  const openLink = (url) => Linking.openURL(url);
  return (
    <View>
      <Eyebrow>WE'RE HERE TO HELP</Eyebrow>
      <Text style={s.pageTitle}>Talk to our team.</Text>
      <InfoCard title="Call us">
        <Text style={s.contactLink} onPress={() => openLink('tel:0115550123')}>011 555 0123</Text>
      </InfoCard>
      <InfoCard title="Email">
        <Text style={s.contactLink} onPress={() => openLink('mailto:info@nextlevelarena.co.za')}>
          info@nextlevelarena.co.za
        </Text>
      </InfoCard>
      <View style={s.includedCard}>
        <Text style={s.cardTitle}>Visit the arena</Text>
        <Text style={s.body}>Johannesburg, South Africa</Text>
        <Text style={s.body}>12 Example Street, Johannesburg, 2000</Text>
        <Text style={s.smallNote}>Sample project location; verify before publishing.</Text>
        <TouchableOpacity
          style={s.mapButton}
          onPress={() => openLink('https://www.google.com/maps/search/?api=1&query=12%20Example%20Street%2C%20Johannesburg%2C%202000')}
        >
          <Text style={s.mapButtonText}>MAP · JOHANNESBURG</Text>
        </TouchableOpacity>
      </View>
      <InfoCard title="Opening hours">
        Mon-Fri · 10:00-22:00{'\n'}Sat-Sun · 09:00-23:00
      </InfoCard>
      <InfoCard title="Follow us">
        <Text style={s.contactLink} onPress={() => openLink('https://www.instagram.com/nextlevelarena/')}>Instagram · @nextlevelarena</Text>
        <Text style={s.contactLink} onPress={() => openLink('https://www.facebook.com/nextlevelarena')}>Facebook · /nextlevelarena</Text>
        <Text style={s.contactLink} onPress={() => openLink('https://www.tiktok.com/@nextlevelarena')}>TikTok · @nextlevelarena</Text>
      </InfoCard>
    </View>
  );
}

function InfoCard({ title, children }) {
  return (
    <View style={s.infoCard}>
      <Text style={s.cardTitle}>{title}</Text>
      <Text style={s.body}>{children}</Text>
    </View>
  );
}

function EstimateRow({ label, value }) {
  return (
    <View style={s.estimateRow}>
      <Text style={s.estimateLabel}>{label}</Text>
      <Text style={s.estimateValue}>{value}</Text>
    </View>
  );
}

function Dropdown({ label, value, options, open, setOpen, onPick }) {
  return (
    <View style={s.dropdownWrap}>
      <TouchableOpacity
        style={s.input}
        onPress={() => setOpen(!open)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <Text style={s.dropdownText}>{label}: {value}  ▾</Text>
      </TouchableOpacity>
      {open && options.map((option) => (
        <TouchableOpacity
          key={option}
          style={s.option}
          onPress={() => { onPick(option); setOpen(false); }}
        >
          <Text style={s.dropdownText}>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: {
    height: 66,
    backgroundColor: C.panel,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  logoImg: { height: 44, width: 118, backgroundColor: C.bg },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: C.violet,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  content: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 28 },
  eyebrow: {
    color: C.cyan,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  hero: { color: C.text, fontSize: 27, lineHeight: 31, fontWeight: '900' },
  heroAccent: { color: C.cyan, marginBottom: 14 },
  pageTitle: { color: C.text, fontSize: 25, lineHeight: 31, fontWeight: '900', marginBottom: 12 },
  sectionTitle: { color: C.text, fontSize: 18, fontWeight: '800', marginTop: 22, marginBottom: 4 },
  body: { color: C.text, fontSize: 14, lineHeight: 20, marginBottom: 12 },
  heroImage: { width: '100%', height: 172, borderRadius: 14, marginTop: 2, marginBottom: 12 },
  aboutImage: { width: '100%', height: 174, borderRadius: 14, marginBottom: 12 },
  buttonRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  button: {
    minHeight: 42,
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginVertical: 4,
  },
  primaryButton: { backgroundColor: C.pink },
  outlineButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: C.cyan },
  buttonText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  cyanText: { color: C.cyan },
  chipRow: { flexDirection: 'row', marginBottom: 12, marginTop: 2 },
  homeChip: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: C.panel,
    borderRadius: 9,
    paddingVertical: 9,
    marginRight: 6,
  },
  chipText: { color: C.muted, fontSize: 10, fontWeight: '600' },
  filterChip: {
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginRight: 7,
  },
  filterChipActive: { backgroundColor: C.cyan, borderColor: C.cyan },
  filterTextActive: { color: C.bg, fontWeight: '800' },
  infoCard: { backgroundColor: C.panel, padding: 14, borderRadius: 13, marginBottom: 9 },
  cardTitle: { color: C.text, fontSize: 14, fontWeight: '800', marginBottom: 4 },
  packageCard: {
    minHeight: 80,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.panel,
    borderRadius: 13,
    padding: 9,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#211D42',
  },
  packageImage: { width: 66, height: 62, borderRadius: 9, backgroundColor: C.panelLight },
  packageCopy: { flex: 1, marginLeft: 10, marginRight: 5 },
  packageName: { color: C.text, fontSize: 12, fontWeight: '800', marginBottom: 4 },
  packageDescription: { color: C.muted, fontSize: 10 },
  packagePrice: { color: C.cyan, fontSize: 13, fontWeight: '800' },
  priceTableToggle: {
    backgroundColor: C.panel,
    borderRadius: 9,
    padding: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  priceTableToggleText: { color: C.cyan, fontSize: 12, fontWeight: '800' },
  priceTable: { borderWidth: 1, borderColor: C.line, borderRadius: 9, overflow: 'hidden' },
  priceTableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.panel,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    paddingHorizontal: 9,
    paddingVertical: 8,
  },
  priceTableHeader: { backgroundColor: C.panelLight },
  priceTableCell: { color: C.text, fontSize: 9 },
  priceTableName: { flex: 1 },
  priceTableType: { width: 63 },
  priceTableFee: { width: 52, color: C.cyan, textAlign: 'right' },
  priceTableHeaderText: { fontWeight: '800', color: C.muted },
  detailImage: { width: '100%', height: 188, borderRadius: 14, marginBottom: 12 },
  experienceTag: {
    alignSelf: 'flex-start',
    backgroundColor: C.panelLight,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginBottom: 9,
  },
  experienceTagText: { color: C.muted, fontSize: 9, fontWeight: '800' },
  detailPrice: { color: C.cyan, fontSize: 20, fontWeight: '900', marginBottom: 12 },
  includedCard: { backgroundColor: C.panel, padding: 14, borderRadius: 13, marginBottom: 10 },
  includedLine: { color: C.text, fontSize: 13, lineHeight: 24 },
  addButton: { alignSelf: 'flex-start', marginTop: 2 },
  selectionList: { marginTop: 1, marginBottom: 8 },
  selectionRow: {
    minHeight: 35,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.panel,
    borderRadius: 8,
    paddingHorizontal: 9,
    marginBottom: 6,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 5,
    marginRight: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: C.cyan, borderColor: C.cyan },
  checkboxTick: { color: C.bg, fontSize: 12, lineHeight: 15, fontWeight: '900' },
  selectionName: { flex: 1, color: C.text, fontSize: 12, fontWeight: '700' },
  selectionPrice: { color: C.muted, fontSize: 10 },
  calculateButton: { alignSelf: 'flex-start', marginBottom: 8 },
  estimateCard: { backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, padding: 13, borderRadius: 13, marginTop: 2 },
  estimateRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 3 },
  estimateLabel: { color: C.muted, fontSize: 11 },
  estimateValue: { color: C.text, fontSize: 11 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: C.line,
    marginTop: 6,
    paddingTop: 8,
  },
  totalLabel: { color: C.cyan, fontSize: 14, fontWeight: '900' },
  totalValue: { color: C.cyan, fontSize: 15, fontWeight: '900' },
  quoteNote: { color: C.muted, fontSize: 9, lineHeight: 14, marginTop: 9 },
  input: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 9,
    color: C.text,
    fontSize: 13,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  dropdownWrap: { marginBottom: 4 },
  dropdownText: { color: C.text, fontSize: 12 },
  option: { backgroundColor: C.panel, padding: 12, borderBottomWidth: 1, borderColor: C.line },
  error: { color: C.pink, fontSize: 12, fontWeight: '700', marginVertical: 8 },
  success: { color: C.cyan, fontSize: 13, lineHeight: 19, marginVertical: 10 },
  contactLink: { color: C.muted, fontSize: 13, lineHeight: 20 },
  smallNote: { color: C.muted, fontSize: 9, marginBottom: 10 },
  mapButton: { height: 90, backgroundColor: '#2C1A55', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  mapButtonText: { color: C.cyan, fontSize: 12, fontWeight: '900' },
  tabBar: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.panel,
    borderTopWidth: 1,
    borderTopColor: C.line,
    paddingTop: 6,
    paddingBottom: 4,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { color: C.muted, fontSize: 17, lineHeight: 21, fontWeight: '700' },
  activeTabIcon: { color: C.cyan },
  tabText: { color: C.muted, fontSize: 9, marginTop: 2 },
  activeTabText: { color: C.cyan },
});
