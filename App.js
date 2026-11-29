import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Linking, SafeAreaView, StatusBar } from 'react-native';
import { items } from './data';

const C = { bg: '#0D0B1E', panel: '#17143A', violet: '#7C3CFF', cyan: '#00E5FF', pink: '#FF2E88', text: '#ECEAFF' };
const money = (n) => 'R' + n.toFixed(2);

export default function App() {
  const [screen, setScreen] = useState({ name: 'home', id: null });
  const go = (name, id = null) => setScreen({ name, id });

  const tabs = [['home', '🏠', 'Home'], ['about', 'ℹ️', 'About'], ['packages', '🎮', 'Packages'], ['fees', '💰', 'Fees'], ['contact', '📞', 'Contact']];
  const active = screen.name === 'details' ? 'packages' : screen.name;

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" />
      <View style={s.header}><Text style={s.logo}>NEXT<Text style={{ color: C.pink }}>LEVEL</Text></Text></View>
      <ScrollView contentContainerStyle={{ padding: 18 }}>
        {screen.name === 'home' && <Home go={go} />}
        {screen.name === 'about' && <About />}
        {screen.name === 'packages' && <Packages go={go} />}
        {screen.name === 'details' && <Details id={screen.id} go={go} />}
        {screen.name === 'fees' && <Fees />}
        {screen.name === 'contact' && <Contact />}
      </ScrollView>
      <View style={s.tabBar}>
        {tabs.map((t) => (
          <TouchableOpacity key={t[0]} style={s.tab} onPress={() => go(t[0])}>
            <Text style={{ fontSize: 22 }}>{t[1]}</Text>
            <Text style={[s.tabText, active === t[0] && { color: C.cyan }]}>{t[2]}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

function Home({ go }) {
  return (
    <View>
      <Text style={s.hero}>Level up your game day</Text>
      <Text style={s.body}>Next Level is a gaming arena in Johannesburg for casual players, esports teams, schools and companies. We have high-performance PCs, consoles, VR, racing sims and escape rooms.</Text>
      <TouchableOpacity style={s.btn} onPress={() => go('packages')}><Text style={s.btnText}>See packages</Text></TouchableOpacity>
      <TouchableOpacity style={[s.btn, s.btnAlt]} onPress={() => go('fees')}><Text style={[s.btnText, { color: C.cyan }]}>Get a quote</Text></TouchableOpacity>
      <Text style={s.h2}>What we do</Text>
      <TouchableOpacity style={s.card} onPress={() => go('packages')}><Text style={s.h3}>Gaming Packages</Text><Text style={s.body}>Full-day passes, VIP rooms, coaching and birthday parties.</Text></TouchableOpacity>
      <TouchableOpacity style={s.card} onPress={() => go('packages')}><Text style={s.h3}>Individual Experiences</Text><Text style={s.body}>VR, racing simulators and escape rooms at R750 each.</Text></TouchableOpacity>
    </View>
  );
}

function About() {
  const blocks = [
    ['History', 'Jason Naidoo, an avid gamer, opened Next Level in Johannesburg in 2023 so gamers could have good equipment and organised competitions.'],
    ['Vision', 'To be the most loved gaming and esports venue in South Africa.'],
    ['Mission', 'Give gamers of all ages top equipment, fair competition and a place to meet friends.'],
    ['Goals', 'Host more tournaments, partner with more schools and open a second venue.'],
  ];
  return (
    <View>
      <Text style={s.h2}>About Us</Text>
      {blocks.map((b) => (<View key={b[0]} style={s.card}><Text style={s.h3}>{b[0]}</Text><Text style={s.body}>{b[1]}</Text></View>))}
    </View>
  );
}

function Packages({ go }) {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(false); // drop-down menu
  const shown = items.filter((i) => filter === 'All' || i.type === filter);
  return (
    <View>
      <Text style={s.h2}>Packages and Experiences</Text>
      <Dropdown label="Show" value={filter} options={['All', 'Package', 'Experience']} open={open} setOpen={setOpen} onPick={setFilter} />
      {shown.map((i) => (
        <TouchableOpacity key={i.id} style={s.card} onPress={() => go('details', i.id)}>
          <Text style={s.h3}>{i.name}</Text><Text style={s.body}>{i.purpose}</Text><Text style={{ color: C.cyan }}>{money(i.price)}</Text>
        </TouchableOpacity>
      ))}
      <Text style={s.h2}>Price table</Text>
      <View style={s.table}>
        {shown.map((i) => (<View key={i.id} style={s.row}><Text style={[s.body, { flex: 1 }]}>{i.name}</Text><Text style={s.body}>{money(i.price)}</Text></View>))}
      </View>
    </View>
  );
}

function Details({ id, go }) {
  const item = items.find((x) => x.id === id);
  if (!item) return <Text style={s.body}>That package was not found.</Text>;
  return (
    <View>
      <Text style={s.h2}>{item.name}</Text>
      <View style={s.card}>
        <Text style={s.body}>Fee: {money(item.price)}</Text>
        <Text style={s.body}>Purpose: {item.purpose}</Text>
        <Text style={s.h3}>Includes</Text>
        {item.includes.map((x) => (<Text key={x} style={s.body}>• {x}</Text>))}
      </View>
      <TouchableOpacity style={s.btn} onPress={() => go('fees')}><Text style={s.btnText}>Add to quote</Text></TouchableOpacity>
    </View>
  );
}

function Fees() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [time, setTime] = useState('');
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState([]); // selection is stored in this array
  const [error, setError] = useState('');
  const [quote, setQuote] = useState(null);
  const [thanks, setThanks] = useState('');

  const toggle = (id) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  const discountFor = (n) => (n === 1 ? 0 : n === 2 ? 0.05 : n === 3 ? 0.1 : 0.15);

  const calculate = () => {
    setThanks('');
    if (selected.length === 0) { setError('Please select at least one package or experience.'); return null; }
    setError('');
    let subtotal = 0;
    for (const id of selected) subtotal += items.find((x) => x.id === id).price;
    const rate = discountFor(selected.length);
    const afterDiscount = subtotal - subtotal * rate;
    const vat = afterDiscount * 0.15;
    const q = { subtotal, rate, discount: subtotal * rate, vat, total: afterDiscount + vat };
    setQuote(q);
    return q;
  };

  const request = () => {
    // error handling for each field
    if (!/^[A-Za-z' -]{2,}$/.test(name.trim())) return setError('Name must be letters only (at least 2).');
    if (!/^0\d{9}$/.test(phone.trim())) return setError('Phone must be 10 digits and start with 0.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (time === '') return setError('Please choose a contact time.');
    if (calculate()) setThanks('Thanks ' + name.trim() + '! A consultant will contact you in the ' + time.toLowerCase() + ' to confirm your booking and send an invoice.');
  };

  return (
    <View>
      <Text style={s.h2}>Calculate your total</Text>
      <TextInput style={s.input} placeholder="Name" placeholderTextColor="#888" value={name} onChangeText={setName} />
      <TextInput style={s.input} placeholder="Phone (0821234567)" placeholderTextColor="#888" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <TextInput style={s.input} placeholder="Email" placeholderTextColor="#888" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <Dropdown label="Contact time" value={time || 'Choose...'} options={['Morning', 'Afternoon', 'Evening']} open={open} setOpen={setOpen} onPick={setTime} />
      {items.map((i) => (
        <TouchableOpacity key={i.id} style={s.check} onPress={() => toggle(i.id)}>
          <Text style={s.box}>{selected.includes(i.id) ? '☑' : '☐'}</Text>
          <Text style={[s.body, { flex: 1 }]}>{i.name} ({money(i.price)})</Text>
        </TouchableOpacity>
      ))}
      {error !== '' && <Text style={s.error}>{error}</Text>}
      <TouchableOpacity style={s.btn} onPress={calculate}><Text style={s.btnText}>Calculate</Text></TouchableOpacity>
      <TouchableOpacity style={[s.btn, s.btnAlt]} onPress={request}><Text style={[s.btnText, { color: C.cyan }]}>Request a consultant</Text></TouchableOpacity>
      {quote && (
        <View style={s.card}>
          <Text style={s.h3}>Your quote</Text>
          <Text style={s.body}>Subtotal: {money(quote.subtotal)}</Text>
          <Text style={s.body}>Discount ({quote.rate * 100}%): -{money(quote.discount)}</Text>
          <Text style={s.body}>VAT (15%): {money(quote.vat)}</Text>
          <Text style={s.h3}>Total: {money(quote.total)}</Text>
          <Text style={s.body}>This is a quote only, not an invoice.</Text>
        </View>
      )}
      {thanks !== '' && <Text style={[s.body, { color: C.cyan }]}>{thanks}</Text>}
    </View>
  );
}

function Contact() {
  return (
    <View>
      <Text style={s.h2}>Contact Us</Text>
      <View style={s.card}>
        <Text style={s.body} onPress={() => Linking.openURL('tel:0115550123')}>Phone: 011 555 0123</Text>
        <Text style={s.body} onPress={() => Linking.openURL('mailto:info@nextlevelarena.co.za')}>Email: info@nextlevelarena.co.za</Text>
        <Text style={s.body}>Instagram: @nextlevelarena</Text>
        <Text style={s.body}>Facebook: /nextlevelarena</Text>
        <Text style={s.body}>TikTok: @nextlevelarena</Text>
        <Text style={s.body}>Address: 12 Example Street, Johannesburg, 2000</Text>
      </View>
      <TouchableOpacity style={s.btn} onPress={() => Linking.openURL('https://www.google.com/maps/search/?api=1&query=Johannesburg')}>
        <Text style={s.btnText}>Get directions (map)</Text>
      </TouchableOpacity>
      <View style={s.table}>
        <View style={s.row}><Text style={[s.body, { flex: 1 }]}>Mon to Fri</Text><Text style={s.body}>10:00 to 22:00</Text></View>
        <View style={s.row}><Text style={[s.body, { flex: 1 }]}>Sat and Sun</Text><Text style={s.body}>09:00 to 23:00</Text></View>
      </View>
    </View>
  );
}

// simple drop-down menu that I use on two screens
function Dropdown({ label, value, options, open, setOpen, onPick }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <TouchableOpacity style={s.input} onPress={() => setOpen(!open)}>
        <Text style={{ color: C.text }}>{label}: {value} ▾</Text>
      </TouchableOpacity>
      {open && options.map((o) => (
        <TouchableOpacity key={o} style={s.option} onPress={() => { onPick(o); setOpen(false); }}>
          <Text style={{ color: C.text }}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { backgroundColor: C.panel, padding: 14, paddingTop: 36 },
  logo: { color: C.cyan, fontSize: 24, fontWeight: '900', letterSpacing: 1 },
  hero: { color: C.text, fontSize: 34, fontWeight: '900', marginBottom: 12 },
  h2: { color: C.cyan, fontSize: 22, fontWeight: '800', marginVertical: 14 },
  h3: { color: C.text, fontSize: 17, fontWeight: '700', marginVertical: 6 },
  body: { color: C.text, fontSize: 16, lineHeight: 23, marginBottom: 4 },
  card: { backgroundColor: C.panel, padding: 16, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: C.violet },
  btn: { backgroundColor: C.pink, padding: 14, alignItems: 'center', marginVertical: 6 },
  btnAlt: { backgroundColor: 'transparent', borderWidth: 2, borderColor: C.cyan },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  input: { backgroundColor: C.panel, borderWidth: 1, borderColor: C.violet, color: C.text, padding: 12, marginBottom: 10 },
  option: { backgroundColor: C.panel, padding: 12, borderWidth: 1, borderColor: C.violet },
  check: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  box: { color: C.cyan, fontSize: 24, marginRight: 10 },
  error: { color: C.pink, marginVertical: 8, fontWeight: '700' },
  table: { borderWidth: 1, borderColor: C.violet, marginTop: 10 },
  row: { flexDirection: 'row', padding: 10, borderBottomWidth: 1, borderBottomColor: C.violet },
  tabBar: { flexDirection: 'row', backgroundColor: C.panel, paddingBottom: 14, paddingTop: 8 },
  tab: { flex: 1, alignItems: 'center' },
  tabText: { color: C.text, fontSize: 11 },
});
