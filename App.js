import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView,
  I18nManager,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Force RTL layout
I18nManager.forceRTL(true);
I18nManager.allowRTL(true);

const { width } = Dimensions.get('window');

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'home', title: 'الرئيسية', icon: '🏠' },
    { id: 'intro', title: 'المقدمة', icon: '📖' },
    { id: 'makharij', title: 'المخارج', icon: '🗣️' },
    { id: 'sifat', title: 'الصفات', icon: '✨' },
    { id: 'ahkam', title: 'الأحكام', icon: '📚' },
    { id: 'stats', title: 'الإحصائيات', icon: '📊' },
  ];

  const renderNavigation = () => (
    <View style={styles.navigation}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {sections.map((section) => (
          <TouchableOpacity
            key={section.id}
            style={[
              styles.navButton,
              activeSection === section.id && styles.navButtonActive,
            ]}
            onPress={() => setActiveSection(section.id)}
          >
            <Text style={styles.navIcon}>{section.icon}</Text>
            <Text
              style={[
                styles.navText,
                activeSection === section.id && styles.navTextActive,
              ]}
            >
              {section.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderHome = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>مرحباً بكم في المقدمة الجزرية</Text>
        <Text style={styles.cardText}>
          منظومة شعرية في علم التجويد تتكون من{' '}
          <Text style={styles.highlight}>107 أبيات</Text>، نظمها الإمام ابن
          الجزري رحمه الله لتسهيل حفظ أحكام التجويد
        </Text>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>107</Text>
            <Text style={styles.statLabel}>بيتاً شعرياً</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>17</Text>
            <Text style={styles.statLabel}>مخرجاً للحروف</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>28</Text>
            <Text style={styles.statLabel}>حرفاً عربياً</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>7</Text>
            <Text style={styles.statLabel}>صفات لازمة</Text>
          </View>
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>⭐ أهمية المقدمة الجزرية</Text>
          {[
            'مرجع أساسي في علم التجويد منذ أكثر من 600 عام',
            'سهلة الحفظ بفضل النظم الشعري المحكم',
            'شاملة لجميع أحكام التجويد الأساسية',
            'معتمدة في المعاهد والجامعات الإسلامية',
            'عليها شروحات كثيرة من العلماء عبر العصور',
          ].map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>◆</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>البداية والخاتمة</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            يَقُولُ رَاجِي عَفْوِ رَبٍّ سَامِعِ *** مُحَمَّدُ بْنُ الْجَزَرِيِّ
            الشَّافِعِي
          </Text>
          <Text style={styles.poetryLine}>
            الْحَمْدُ لِلَّهِ وَصَلَّى اللَّهُ *** عَلَى نَبِيِّهِ وَمُصْطَفَاهُ
          </Text>
          <Text style={styles.poetryLine}>
            مُحَمَّدٍ وَآلِهِ وَصَحْبِهِ *** وَمُقْرِئِ الْقُرْآنِ مَعْ مُحِبِّهِ
          </Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderIntro = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>التعريف بالإمام ابن الجزري</Text>
        <View style={styles.highlightBox}>
          <Text style={styles.sectionTitle}>نبذة عن المؤلف</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>الاسم:</Text>
            <Text style={styles.infoText}>
              محمد بن محمد بن محمد بن علي بن يوسف الجزري
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>الكنية:</Text>
            <Text style={styles.infoText}>أبو الخير شمس الدين</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>المولد:</Text>
            <Text style={styles.infoText}>751 هـ في دمشق</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>الوفاة:</Text>
            <Text style={styles.infoText}>833 هـ في شيراز</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>العمر:</Text>
            <Text style={styles.infoText}>82 عاماً قضاها في خدمة القرآن الكريم</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>مؤلفاته الشهيرة</Text>
        {[
          { title: 'النشر في القراءات العشر', desc: 'أهم كتاب في القراءات' },
          { title: 'المقدمة الجزرية', desc: 'منظومة في التجويد (107 بيت)' },
          { title: 'الدرة المضية', desc: 'في القراءات الثلاث المتممة للعشر' },
          { title: 'طيبة النشر', desc: 'منظومة في القراءات العشر (1014 بيت)' },
          { title: 'غاية النهاية', desc: 'في طبقات القراء' },
        ].map((book, index) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>◆</Text>
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.bookDesc}>{book.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>فضل تعلم التجويد</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            وَالأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لَازِمُ *** مَنْ لَمْ يُجَوِّدِ
            الْقُرْآنَ آثِمُ
          </Text>
          <Text style={styles.poetryLine}>
            لأَنَّهُ بِهِ الإِلَهُ أَنْزَلاَ *** وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلاَ
          </Text>
          <Text style={styles.poetryLine}>
            وَهُوَ أَيْضاً حِلْيَةُ التِّلاَوَةِ *** وَزِينَةُ الأَدَاءِ
            وَالْقِرَاءَةِ
          </Text>
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>حكم التجويد</Text>
          <Text style={styles.cardText}>
            التجويد <Text style={styles.highlight}>واجب شرعي</Text> على كل من يقرأ
            القرآن الكريم
          </Text>
          <Text style={styles.cardText}>
            فمن لم يجود القرآن فهو <Text style={styles.highlight}>آثم</Text>
          </Text>
          <Text style={styles.cardText}>
            لأن الله أنزل القرآن <Text style={styles.highlight}>مجوداً</Text> على
            نبيه محمد ﷺ
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>تقسيم المنظومة</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الموضوع</Text>
            <Text style={styles.tableHeaderCell}>الأبيات</Text>
            <Text style={styles.tableHeaderCell}>النسبة</Text>
          </View>
          {[
            { topic: 'المقدمة والخاتمة', count: 8, percent: '7.5%' },
            { topic: 'مخارج الحروف', count: 21, percent: '19.6%' },
            { topic: 'صفات الحروف', count: 25, percent: '23.4%' },
            { topic: 'أحكام النون الساكنة', count: 15, percent: '14%' },
            { topic: 'الميم والنون المشددتين', count: 6, percent: '5.6%' },
            { topic: 'أحكام اللامات', count: 12, percent: '11.2%' },
            { topic: 'المد والقصر', count: 14, percent: '13.1%' },
            { topic: 'أحكام متفرقة', count: 6, percent: '5.6%' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.topic}</Text>
              <Text style={styles.tableCell}>{row.count}</Text>
              <Text style={styles.tableCell}>{row.percent}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const renderMakharij = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>مخارج الحروف</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            مَخَارِجُ الْحُرُوفِ سَبْعَةَ عَشَرْ *** عَلَى الَّذِي يَخْتَارُهُ مَنِ
            اخْتَبَرْ
          </Text>
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>المخارج الرئيسية</Text>
          <Text style={styles.cardText}>
            عدد مخارج الحروف <Text style={styles.highlight}>17 مخرجاً</Text>
          </Text>
          <Text style={styles.cardText}>
            موزعة على <Text style={styles.highlight}>5 مخارج عامة</Text>
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>المخارج العامة الخمسة</Text>
        <View style={styles.makhrijGrid}>
          {[
            { name: 'الجوف', letters: 'ا - و - ي', count: '3 حروف' },
            { name: 'الحلق', letters: 'ء - ه - ع - ح - غ - خ', count: '6 حروف' },
            {
              name: 'اللسان',
              letters: 'ق - ك - ج - ش - ي - ض - ل - ن - ر...',
              count: '18 حرفاً',
            },
            { name: 'الشفتان', letters: 'ف - ب - م - و', count: '4 حروف' },
            { name: 'الخيشوم', letters: 'الغنة', count: 'مخرج واحد' },
          ].map((makhrij, index) => (
            <View key={index} style={styles.makhrijCard}>
              <Text style={styles.makhrijTitle}>{makhrij.name}</Text>
              <Text style={styles.makhrijLetters}>{makhrij.letters}</Text>
              <Text style={styles.makhrijCount}>{makhrij.count}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>المخارج السبعة عشر بالتفصيل</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>المخرج</Text>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الحروف</Text>
            <Text style={styles.tableHeaderCell}>العدد</Text>
          </View>
          {[
            { makhrij: 'الجوف', letters: 'ا - و - ي', count: '3' },
            { makhrij: 'أقصى الحلق', letters: 'ء - ه', count: '2' },
            { makhrij: 'وسط الحلق', letters: 'ع - ح', count: '2' },
            { makhrij: 'أدنى الحلق', letters: 'غ - خ', count: '2' },
            { makhrij: 'أقصى اللسان', letters: 'ق', count: '1' },
            { makhrij: 'أقصى اللسان (أسفل)', letters: 'ك', count: '1' },
            { makhrij: 'وسط اللسان', letters: 'ج - ش - ي', count: '3' },
            { makhrij: 'إحدى حافتي اللسان', letters: 'ض', count: '1' },
            { makhrij: 'حافتا اللسان', letters: 'ل', count: '1' },
            { makhrij: 'طرف اللسان', letters: 'ن', count: '1' },
            { makhrij: 'طرف اللسان (ظهره)', letters: 'ر', count: '1' },
            { makhrij: 'طرف اللسان (الثنايا)', letters: 'ط - د - ت', count: '3' },
            { makhrij: 'طرف اللسان (الثنايا)', letters: 'ص - ز - س', count: '3' },
            { makhrij: 'طرف اللسان (أطراف)', letters: 'ظ - ذ - ث', count: '3' },
            { makhrij: 'الشفة السفلى', letters: 'ف', count: '1' },
            { makhrij: 'الشفتان معاً', letters: 'ب - م - و', count: '3' },
            { makhrij: 'الخيشوم', letters: 'الغنة', count: '-' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.makhrij}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.letters}</Text>
              <Text style={styles.tableCell}>{row.count}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const renderSifat = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>صفات الحروف</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            صِفَاتُهَا جَهْرٌ وَرِخْوٌ مُسْتَفِلْ *** مُنْفَتِحٌ مُصْمَتَةٌ
            وَالضِّدَّ قُلْ
          </Text>
          <Text style={styles.poetryLine}>
            مَهْمُوسُهَا فَحَثَّهُ شَخْصٌ سَكَتْ *** شَدِيدُهَا لَفْظُ أَجِدْ قَطٍ
            بَكَتْ
          </Text>
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>أقسام الصفات</Text>
          <Text style={styles.cardText}>
            تنقسم صفات الحروف إلى قسمين:
          </Text>
          <Text style={styles.cardText}>
            • <Text style={styles.highlight}>صفات لها ضد</Text> (10 صفات - 5 أزواج)
          </Text>
          <Text style={styles.cardText}>
            • <Text style={styles.highlight}>صفات لا ضد لها</Text> (7 صفات)
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الصفات التي لها ضد</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الصفة</Text>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>المضادة</Text>
            <Text style={styles.tableHeaderCell}>العدد</Text>
          </View>
          {[
            { sifah: 'الهمس (10)', opposite: 'الجهر (19)', total: '29' },
            { sifah: 'الشدة (8)', opposite: 'الرخاوة (16)', total: '24' },
            { sifah: 'البينية (5)', opposite: '-', total: '5' },
            { sifah: 'الاستعلاء (7)', opposite: 'الاستفال (22)', total: '29' },
            { sifah: 'الإطباق (4)', opposite: 'الانفتاح (25)', total: '29' },
            { sifah: 'الإذلاق (6)', opposite: 'الإصمات (23)', total: '29' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.sifah}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.opposite}</Text>
              <Text style={styles.tableCell}>{row.total}</Text>
            </View>
          ))}
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>الجمل المساعدة للحفظ</Text>
          {[
            'الهمس: فَحَثَّهُ شَخْصٌ سَكَتْ (10 حروف)',
            'الشدة: أَجِدْ قَطٍ بَكَتْ (8 حروف)',
            'البينية: لِنْ عُمَرْ (5 حروف)',
            'الاستعلاء: خُصَّ ضَغْطٍ قِظْ (7 حروف)',
            'الإطباق: ص ض ط ظ (4 حروف)',
            'الإذلاق: فِرَّ مِنْ لُبّ (6 حروف)',
          ].map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>◆</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الصفات التي لا ضد لها</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الصفة</Text>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الحروف</Text>
            <Text style={styles.tableHeaderCell}>العدد</Text>
          </View>
          {[
            { sifah: 'الصفير', letters: 'ص - ز - س', count: '3' },
            { sifah: 'القلقلة', letters: 'ق - ط - ب - ج - د', count: '5' },
            { sifah: 'اللين', letters: 'و - ي (الساكنتان)', count: '2' },
            { sifah: 'الانحراف', letters: 'ل - ر', count: '2' },
            { sifah: 'التكرير', letters: 'ر', count: '1' },
            { sifah: 'التفشي', letters: 'ش', count: '1' },
            { sifah: 'الاستطالة', letters: 'ض', count: '1' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.sifah}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.letters}</Text>
              <Text style={styles.tableCell}>{row.count}</Text>
            </View>
          ))}
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>جملة القلقلة</Text>
          <Text style={[styles.poetryLine, { fontSize: 24, textAlign: 'center' }]}>
            قُطْبُ جَدٍّ
          </Text>
          <Text style={styles.cardText}>
            الحروف الخمسة للقلقلة مجموعة في هذه الجملة
          </Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderAhkam = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>أحكام النون الساكنة والتنوين</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ *** أَرْبَعُ أَحْكَامٍ فَخُذْ
            تَبْيِينِي
          </Text>
          <Text style={styles.poetryLine}>
            فَالأَوَّلُ الإِظْهَارُ قَبْلَ أَحْرُفِ *** لِلْحَلْقِ سِتٌّ رُتِّبَتْ
            فَلْتَعْرِفِ
          </Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>أحكام رئيسية</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>29</Text>
            <Text style={styles.statLabel}>حرفاً (الهجاء كاملاً)</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>الأحكام الأربعة</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الحكم</Text>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الحروف</Text>
            <Text style={styles.tableHeaderCell}>العدد</Text>
          </View>
          {[
            { hukm: 'الإظهار الحلقي', letters: 'ء - ه - ع - ح - غ - خ', count: '6' },
            { hukm: 'الإدغام', letters: 'ي - ر - م - ل - و - ن', count: '6' },
            { hukm: 'الإقلاب', letters: 'ب', count: '1' },
            { hukm: 'الإخفاء', letters: 'الباقي', count: '15' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.hukm}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.letters}</Text>
              <Text style={styles.tableCell}>{row.count}</Text>
            </View>
          ))}
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>الجمل المساعدة</Text>
          {[
            'الإظهار الحلقي: أَ - هـ - ع - ح - غ - خ (6 حروف من الحلق)',
            'الإدغام: يَرْمَلُونَ (6 حروف - منها 4 بغنة: ينمو، و2 بلا غنة: رل)',
            'الإقلاب: حرف واحد فقط: ب',
            'الإخفاء: باقي الحروف (15 حرفاً)',
          ].map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>◆</Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>حروف الإخفاء (15 حرفاً)</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا *** دُمْ طَيِّباً زِدْ فِي
            تُقىً ضَعْ ظَالِماً
          </Text>
        </View>
        <View style={styles.lettersGrid}>
          {['ص', 'ذ', 'ث', 'ك', 'ج', 'ش', 'ق', 'س', 'د', 'ط', 'ز', 'ف', 'ت', 'ض', 'ظ'].map(
            (letter, index) => (
              <View key={index} style={styles.letterBox}>
                <Text style={styles.letterText}>{letter}</Text>
              </View>
            )
          )}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>المد والقصر</Text>
        <View style={styles.poetry}>
          <Text style={styles.poetryLine}>
            وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ *** وَسَمِّ أَوَّلاً طَبِيعِيّاً
            وَهُوْ
          </Text>
          <Text style={styles.poetryLine}>
            مَا لاَ تَوَقُّفٌ لَهُ عَلَى سَبَبْ *** وَلاَ بِدُونِهِ الْحُرُوفُ
            تُجْتَلَبْ
          </Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>نوع المد</Text>
            <Text style={styles.tableHeaderCell}>المقدار</Text>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>مثال</Text>
          </View>
          {[
            { type: 'المد الطبيعي', amount: '2', example: 'قَالَ - قِيلَ' },
            { type: 'المد المتصل', amount: '4-5', example: 'السَّمَاءِ' },
            { type: 'المد المنفصل', amount: '4-5', example: 'قَالُوا۟ ءَامَنَّا' },
            { type: 'العارض للسكون', amount: '2-6', example: 'الْعَالَمِينْ' },
            { type: 'المد اللازم', amount: '6', example: 'الْحَاقَّةُ' },
            { type: 'مد البدل', amount: '2', example: 'ءَامَنَ - إِيمَان' },
            { type: 'مد الصلة', amount: '2/4-5', example: 'لَهُ مَا' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.type}</Text>
              <Text style={styles.tableCell}>{row.amount}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.example}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>أحكام اللامات</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>نوع اللام</Text>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>الحكم</Text>
            <Text style={styles.tableHeaderCell}>مثال</Text>
          </View>
          {[
            { type: 'لام "ال" القمرية', hukm: 'الإظهار', example: 'الْقَمَر' },
            { type: 'لام "ال" الشمسية', hukm: 'الإدغام', example: 'الشَّمْس' },
            { type: 'لام الفعل', hukm: 'الإظهار غالباً', example: 'يَلْتَقِطْهُ' },
            { type: 'لام الأمر', hukm: 'الإظهار دائماً', example: 'فَلْيَنظُرِ' },
            { type: 'لام الاسم', hukm: 'الإظهار دائماً', example: 'سَلْسَبِيلاً' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.type}</Text>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.hukm}</Text>
              <Text style={styles.tableCell}>{row.example}</Text>
            </View>
          ))}
        </View>

        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>الحروف الشمسية والقمرية</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>الشمسية (14):</Text>
            <Text style={styles.infoText}>ت - ث - د - ذ - ر - ز - س - ش - ص - ض - ط - ظ - ل - ن</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>القمرية (14):</Text>
            <Text style={styles.infoText}>أ - ب - ج - ح - خ - ع - غ - ف - ق - ك - م - هـ - و - ي</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderStats = () => (
    <ScrollView style={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>الإحصائيات والبيانات</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>107</Text>
            <Text style={styles.statLabel}>عدد أبيات المنظومة</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>29</Text>
            <Text style={styles.statLabel}>حرفاً هجائياً</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>17</Text>
            <Text style={styles.statLabel}>مخرجاً للحروف</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>17</Text>
            <Text style={styles.statLabel}>صفة للحروف</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>نسب التقدم في دراسة المنظومة</Text>
        {[
          { topic: 'المقدمة والخاتمة', percent: 8 },
          { topic: 'مخارج الحروف', percent: 20 },
          { topic: 'صفات الحروف', percent: 23 },
          { topic: 'أحكام النون الساكنة', percent: 14 },
          { topic: 'الميم والنون المشددتين', percent: 6 },
          { topic: 'أحكام اللامات', percent: 11 },
          { topic: 'المد والقصر', percent: 13 },
          { topic: 'أحكام متفرقة', percent: 6 },
        ].map((item, index) => (
          <View key={index} style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>{item.topic}</Text>
              <Text style={styles.progressPercent}>{item.percent}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${item.percent}%` }]} />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>توزيع الموضوعات</Text>
        <View style={styles.chartLegend}>
          {[
            { label: 'المقدمة والخاتمة', percent: '7.5%', color: '#1a4d2e' },
            { label: 'مخارج الحروف', percent: '19.6%', color: '#2d6a4f' },
            { label: 'صفات الحروف', percent: '23.4%', color: '#52796f' },
            { label: 'أحكام النون', percent: '14%', color: '#84a98c' },
            { label: 'أحكام اللامات', percent: '11.2%', color: '#d4af37' },
            { label: 'المد والقصر', percent: '13.1%', color: '#b8941e' },
            { label: 'أحكام متفرقة', percent: '11.2%', color: '#8b4513' },
          ].map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: item.color }]} />
              <Text style={styles.legendLabel}>{item.label}</Text>
              <Text style={styles.legendPercent}>{item.percent}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>المخارج والصفات</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, { flex: 2 }]}>البيان</Text>
            <Text style={styles.tableHeaderCell}>العدد</Text>
            <Text style={styles.tableHeaderCell}>النسبة</Text>
          </View>
          {[
            { item: 'عدد المخارج العامة', count: '5', percent: '100%' },
            { item: 'عدد المخارج الخاصة', count: '17', percent: '100%' },
            { item: 'حروف الجوف', count: '3', percent: '10.3%' },
            { item: 'حروف الحلق', count: '6', percent: '20.7%' },
            { item: 'حروف اللسان', count: '18', percent: '62.1%' },
            { item: 'حروف الشفتين', count: '4', percent: '13.8%' },
            { item: 'الصفات لها ضد', count: '10', percent: '58.8%' },
            { item: 'الصفات لا ضد لها', count: '7', percent: '41.2%' },
          ].map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 2 }]}>{row.item}</Text>
              <Text style={styles.tableCell}>{row.count}</Text>
              <Text style={styles.tableCell}>{row.percent}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return renderHome();
      case 'intro':
        return renderIntro();
      case 'makharij':
        return renderMakharij();
      case 'sifat':
        return renderSifat();
      case 'ahkam':
        return renderAhkam();
      case 'stats':
        return renderStats();
      default:
        return renderHome();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a4d2e" />
      <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={styles.header}>
        <Text style={styles.headerTitle}>المقدمة الجزرية</Text>
        <Text style={styles.headerSubtitle}>منظومة في علم التجويد</Text>
        <Text style={styles.headerAuthor}>
          الإمام محمد بن الجزري (751-833 هـ)
        </Text>
      </LinearGradient>

      {renderNavigation()}
      {renderSection()}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾
        </Text>
        <Text style={styles.footerCopyright}>
          المقدمة الجزرية - دليل تفاعلي لعلم التجويد © 2026
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f2027',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#d4af37',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#ecf0f1',
    marginBottom: 4,
    textAlign: 'center',
  },
  headerAuthor: {
    fontSize: 14,
    color: '#d4af37',
    textAlign: 'center',
  },
  navigation: {
    backgroundColor: 'rgba(26, 77, 46, 0.95)',
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#d4af37',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  navButtonActive: {
    backgroundColor: '#d4af37',
    borderColor: '#d4af37',
  },
  navIcon: {
    fontSize: 18,
    marginLeft: 6,
  },
  navText: {
    color: '#ecf0f1',
    fontSize: 14,
    fontWeight: '600',
  },
  navTextActive: {
    color: '#1a4d2e',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 16,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(212, 175, 55, 0.3)',
    paddingBottom: 12,
  },
  cardText: {
    fontSize: 16,
    color: '#ecf0f1',
    lineHeight: 28,
    marginBottom: 12,
  },
  highlight: {
    color: '#d4af37',
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  statCard: {
    width: '48%',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: 2,
    borderColor: '#d4af37',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#ecf0f1',
    textAlign: 'center',
    fontWeight: '600',
  },
  highlightBox: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderWidth: 2,
    borderColor: '#d4af37',
    borderRadius: 10,
    padding: 16,
    marginVertical: 12,
  },
  highlightTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 12,
    textAlign: 'center',
  },
  poetry: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderRightWidth: 4,
    borderRightColor: '#d4af37',
    padding: 16,
    marginVertical: 12,
    borderRadius: 8,
  },
  poetryLine: {
    fontSize: 18,
    color: '#ecf0f1',
    lineHeight: 36,
    textAlign: 'center',
    marginVertical: 6,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 8,
    paddingRight: 8,
  },
  bullet: {
    color: '#d4af37',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 12,
    marginTop: 2,
  },
  listText: {
    flex: 1,
    fontSize: 15,
    color: '#ecf0f1',
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d4af37',
    marginTop: 16,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    marginVertical: 6,
    alignItems: 'flex-start',
  },
  infoLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#d4af37',
    width: 80,
  },
  infoText: {
    flex: 1,
    fontSize: 15,
    color: '#ecf0f1',
    lineHeight: 24,
  },
  bookInfo: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 4,
  },
  bookDesc: {
    fontSize: 14,
    color: '#ecf0f1',
    opacity: 0.9,
  },
  table: {
    marginVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1a4d2e',
    padding: 12,
  },
  tableHeaderCell: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#d4af37',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.2)',
  },
  tableCell: {
    flex: 1,
    fontSize: 13,
    color: '#ecf0f1',
    textAlign: 'center',
  },
  makhrijGrid: {
    marginVertical: 12,
  },
  makhrijCard: {
    backgroundColor: 'rgba(26, 77, 46, 0.3)',
    borderWidth: 2,
    borderColor: '#d4af37',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  makhrijTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 8,
  },
  makhrijLetters: {
    fontSize: 22,
    color: '#ecf0f1',
    marginBottom: 8,
    textAlign: 'center',
  },
  makhrijCount: {
    fontSize: 14,
    color: '#d4af37',
    opacity: 0.8,
  },
  lettersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginVertical: 16,
  },
  letterBox: {
    width: width / 6 - 16,
    aspectRatio: 1,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    borderWidth: 2,
    borderColor: '#d4af37',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  letterText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d4af37',
  },
  progressContainer: {
    marginVertical: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#ecf0f1',
    fontWeight: '600',
  },
  progressPercent: {
    fontSize: 14,
    color: '#d4af37',
    fontWeight: 'bold',
  },
  progressBar: {
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#d4af37',
  },
  chartLegend: {
    marginVertical: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
  },
  legendColor: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginLeft: 12,
  },
  legendLabel: {
    flex: 1,
    fontSize: 14,
    color: '#ecf0f1',
    marginHorizontal: 12,
  },
  legendPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#d4af37',
  },
  footer: {
    backgroundColor: '#1a4d2e',
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 3,
    borderTopColor: '#d4af37',
  },
  footerText: {
    fontSize: 16,
    color: '#d4af37',
    marginBottom: 8,
    textAlign: 'center',
  },
  footerCopyright: {
    fontSize: 12,
    color: '#ecf0f1',
    opacity: 0.8,
    textAlign: 'center',
  },
});
