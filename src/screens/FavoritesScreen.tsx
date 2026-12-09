import React, { useState, useRef, useEffect } from 'react';


import {


  View,


  Text,


  FlatList,


  StyleSheet,


  Image,


  TouchableOpacity,


  Modal,


  Animated,


  TextInput,


  KeyboardAvoidingView,


  Platform,


  Dimensions,


} from 'react-native';


import { useSafeAreaInsets } from 'react-native-safe-area-context';


import Svg, { Path, Line, Rect } from 'react-native-svg';


import { colors, radii, spacing, fontSizes, shadow } from '../theme';


import { FAVORITES } from '../data/mock';


import type { TabScreenProps } from '../navigation/types';





const { width: SW } = Dimensions.get('window');


const CARD_W = (SW - spacing.lg * 2 - spacing.md) / 2;





// ─── SVG Icons ────────────────────────────────────────────────────────────





const PlusIcon = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (


  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">


    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2.2" strokeLinecap="round" />


  </Svg>


);





const EditIcon = ({ size = 18, color = colors.primary }: { size?: number; color?: string }) => (


  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">


    <Path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"


      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />


    <Path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"


      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />


  </Svg>


);





const TrashIcon = ({ size = 16, color = colors.destructive }: { size?: number; color?: string }) => (


  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">


    <Path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"


      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />


  </Svg>


);





const HeartIcon = ({ size = 32, color = colors.border }: { size?: number; color?: string }) => (


  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">


    <Path


      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"


      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"


    />


  </Svg>


);





// ─── Local album cover images from design ────────────────────────────────





const LOCAL_COVERS: Record<string, number> = {


  'fav-recent': require('../../assets/showcase-illustration.png') as number,


  'fav-1': require('../../assets/showcase-illustration.png') as number,


  'fav-2': require('../../assets/showcase-illustration.png') as number,


};





// ─── Screen ───────────────────────────────────────────────────────────────





export const FavoritesScreen: React.FC<TabScreenProps<'Favorites'>> = ({ navigation }) => {


  const insets = useSafeAreaInsets();


  const [editing, setEditing] = useState(false);


  const [data, setData] = useState(FAVORITES);


  const [pendingDelete, setPendingDelete] = useState<string | null>(null);


  const [showAddSheet, setShowAddSheet] = useState(false);


  const [albumName, setAlbumName] = useState('');


  const [toast, setToast] = useState(false);


  const toastOpacity = useRef(new Animated.Value(0)).current;





  useEffect(() => {


    if (toast) {


      Animated.sequence([


        Animated.timing(toastOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),


        Animated.delay(1800),


        Animated.timing(toastOpacity, { toValue: 0, duration: 250, useNativeDriver: true }),


      ]).start(() => setToast(false));


    }


  }, [toast, toastOpacity]);





  const remove = (id: string) => {


    setData(d => d.filter(x => x.id !== id));


    setPendingDelete(null);


    setToast(true);


  };





  const addAlbum = () => {


    if (!albumName.trim()) return;


    setData(d => [...d, {


      id: `fav-${Date.now()}`,


      title: albumName.trim(),


      savedCount: 0,


      coverImages: [],


    }]);


    setAlbumName('');


    setShowAddSheet(false);


  };





  return (


    <View style={[styles.root, { paddingTop: insets.top }]}>


      {/* ── Header ── */}


      <View style={styles.header}>


        {/* RTL: LEFT = action buttons, RIGHT = title */}


        <View style={styles.headerLeft}>


          {editing ? (


            <TouchableOpacity style={styles.saveBtn} onPress={() => setEditing(false)} activeOpacity={0.8}>


              <Text style={styles.saveBtnTxt}>حفظ</Text>


            </TouchableOpacity>


          ) : (


            <View style={styles.headerActions}>


              <TouchableOpacity style={styles.iconCircleBtn} onPress={() => setEditing(true)} activeOpacity={0.8}>


                <EditIcon size={17} />


              </TouchableOpacity>


              <TouchableOpacity style={styles.iconCircleBtn} onPress={() => setShowAddSheet(true)} activeOpacity={0.8}>


                <PlusIcon size={17} />


              </TouchableOpacity>


            </View>


          )}


        </View>





        <Text style={styles.headerTitle}>المفضلة</Text>


      </View>





      {/* ── Album Grid ── */}


      <FlatList


        data={data}


        keyExtractor={it => it.id}


        numColumns={2}


        contentContainerStyle={styles.listContent}


        columnWrapperStyle={styles.columnWrapper}


        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}


        ListEmptyComponent={


          <View style={styles.emptyState}>


            <HeartIcon size={48} color={colors.border} />


            <Text style={styles.emptyTitle}>لا يوجد مفضلات</Text>


            <Text style={styles.emptySub}>ابدأ بإضافة مفضلات لتنظيم اختياراتك</Text>


            <TouchableOpacity style={styles.emptyBtn} onPress={() => setShowAddSheet(true)}>


              <Text style={styles.emptyBtnTxt}>إضافة مفضلة</Text>


            </TouchableOpacity>


          </View>


        }


        renderItem={({ item }) => (


          <TouchableOpacity


            style={styles.card}


            activeOpacity={0.9}


            onPress={() => navigation.navigate('FavoriteAlbum', { id: item.id })}


          >


            {/* Cover image / mosaic */}


            {LOCAL_COVERS[item.id] ? (


              <Image


                source={LOCAL_COVERS[item.id]}


                style={styles.cover}


                resizeMode="cover"


              />


            ) : item.coverImages.length >= 4 ? (


              <View style={styles.mosaic}>


                {item.coverImages.slice(0, 4).map((c, i) => (


                  <Image key={i} source={{ uri: c }} style={styles.mosaicImg} />


                ))}


              </View>


            ) : item.coverImages[0] ? (


              <Image source={{ uri: item.coverImages[0] }} style={styles.cover} />


            ) : (


              <View style={styles.emptyThumb}>


                <HeartIcon size={28} color={colors.border} />


              </View>


            )}





            {/* Edit mode — delete badge */}


            {editing && (


              <TouchableOpacity


                style={styles.deleteBadge}


                onPress={() => setPendingDelete(item.id)}


                hitSlop={8}


              >


                <TrashIcon size={14} color={colors.white} />


              </TouchableOpacity>


            )}





            {/* Card info */}


            <View style={styles.cardBody}>


              <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>


              <Text style={styles.cardCount}>{item.savedCount} حفظ</Text>


            </View>


          </TouchableOpacity>


        )}


      />





      {/* ── Toast ── */}


      {toast && (


        <Animated.View style={[styles.toast, { opacity: toastOpacity }]} pointerEvents="none">


          <Text style={styles.toastTxt}>✓  تم الحذف</Text>


        </Animated.View>


      )}





      {/* ── Delete confirmation (iOS-style action sheet) ── */}


      <Modal visible={!!pendingDelete} transparent animationType="fade">


        <TouchableOpacity


          style={styles.modalOverlay}


          activeOpacity={1}


          onPress={() => setPendingDelete(null)}


        >


          <View style={styles.actionSheet}>


            <View style={styles.actionSheetTop}>


              <Text style={styles.actionSheetTitle}>حذف المفضلة</Text>


              <Text style={styles.actionSheetBody}>


                سيتم حذف "{data.find(d => d.id === pendingDelete)?.title}" دون رجوع ولا يمكن استرجاعها


              </Text>


            </View>


            <View style={styles.actionSheetDivider} />


            <TouchableOpacity


              style={styles.actionSheetBtn}


              onPress={() => pendingDelete && remove(pendingDelete)}


            >


              <Text style={styles.actionSheetBtnRed}>حذف المفضلة</Text>


            </TouchableOpacity>


            <View style={styles.actionSheetDivider} />


            <TouchableOpacity style={styles.actionSheetBtn} onPress={() => setPendingDelete(null)}>


              <Text style={styles.actionSheetBtnBlue}>إلغاء</Text>


            </TouchableOpacity>


          </View>


        </TouchableOpacity>


      </Modal>





      {/* ── Add Album Bottom Sheet ── */}


      <Modal visible={showAddSheet} transparent animationType="slide">


        <TouchableOpacity


          style={styles.modalOverlay}


          activeOpacity={1}


          onPress={() => { setShowAddSheet(false); setAlbumName(''); }}


        />


        <KeyboardAvoidingView


          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}


          style={styles.addSheetWrap}


        >


          <View style={[styles.addSheet, { paddingBottom: insets.bottom + spacing.md }]}>


            <View style={styles.sheetHandle} />





            {/* Sheet header: RTL — close (RIGHT), title (CENTER), save (LEFT) */}


            <View style={styles.addSheetHeader}>


              <TouchableOpacity


                onPress={addAlbum}


                disabled={!albumName.trim()}


                hitSlop={10}


              >


                <Text style={[styles.addSheetSave, !albumName.trim() && styles.addSheetSaveDisabled]}>


                  حفظ


                </Text>


              </TouchableOpacity>





              <Text style={styles.addSheetTitle}>اضافة مفضلة</Text>





              <TouchableOpacity


                onPress={() => { setShowAddSheet(false); setAlbumName(''); }}


                hitSlop={10}


              >


                <Text style={styles.addSheetClose}>›</Text>


              </TouchableOpacity>


            </View>





            {/* Input label */}


            <Text style={styles.inputLabel}>اسم المفضلة</Text>





            {/* Input row: RTL — clear (left), input (center), heart icon (right) */}


            <View style={styles.inputRow}>


              {albumName.length > 0 && (


                <TouchableOpacity onPress={() => setAlbumName('')} hitSlop={8}>


                  <Text style={styles.clearIcon}>✕</Text>


                </TouchableOpacity>


              )}


              <TextInput


                style={styles.textInput}


                value={albumName}


                onChangeText={setAlbumName}


                placeholder="أدخل الاسم"


                placeholderTextColor={colors.textMuted}


                textAlign="right"


                autoFocus


              />


              <HeartIcon size={22} color={colors.border} />


            </View>





            {/* CTA button */}


            <TouchableOpacity


              style={[styles.addSheetCta, !albumName.trim() && styles.addSheetCtaDisabled]}


              disabled={!albumName.trim()}


              onPress={addAlbum}


              activeOpacity={0.85}


            >


              <Text style={styles.addSheetCtaTxt}>إضافة مفضلة</Text>


            </TouchableOpacity>


          </View>


        </KeyboardAvoidingView>


      </Modal>


    </View>


  );


};





// ─── Styles ───────────────────────────────────────────────────────────────





const styles = StyleSheet.create({


  root: { flex: 1, backgroundColor: colors.surface },





  // Header


  header: {


    flexDirection: 'row',


    alignItems: 'center',


    justifyContent: 'space-between',


    paddingHorizontal: spacing.lg,


    paddingVertical: spacing.md + 2,


    backgroundColor: colors.white,


    borderBottomWidth: 1,


    borderBottomColor: colors.border,


  },


  headerTitle: {


    fontSize: fontSizes.xl,


    fontFamily: 'Tajawal_800ExtraBold',


    color: colors.textPrimary,


    textAlign: 'right',


  },


  headerLeft: {},


  headerActions: { flexDirection: 'row', gap: spacing.sm },


  iconCircleBtn: {


    width: 36,


    height: 36,


    borderRadius: 18,


    backgroundColor: colors.white,


    borderWidth: 1,


    borderColor: colors.border,


    alignItems: 'center',


    justifyContent: 'center',


    ...shadow.card,


  },


  saveBtn: {


    paddingVertical: 6,


    paddingHorizontal: spacing.md,


    backgroundColor: colors.primary,


    borderRadius: radii.pill,


  },


  saveBtnTxt: { color: colors.white, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.sm },





  // List


  listContent: { padding: spacing.lg, paddingBottom: 110 },


  columnWrapper: { gap: spacing.md },





  // Card


  card: {


    width: CARD_W,


    backgroundColor: colors.white,


    borderRadius: radii.lg,


    overflow: 'hidden',


    ...shadow.card,


  },


  cover: { width: '100%', height: 150, resizeMode: 'cover' },


  mosaic: { flexDirection: 'row', flexWrap: 'wrap', width: '100%', height: 150 },


  mosaicImg: { width: '50%', height: '50%' },


  emptyThumb: {


    width: '100%',


    height: 150,


    backgroundColor: colors.surface,


    alignItems: 'center',


    justifyContent: 'center',


  },


  cardBody: { padding: spacing.sm + 2 },


  cardTitle: {


    fontSize: fontSizes.md,


    fontFamily: 'Tajawal_700Bold',


    color: colors.textPrimary,


    textAlign: 'right',


    marginBottom: 2,


  },


  cardCount: { fontSize: fontSizes.xs, color: colors.textSecondary, textAlign: 'right' },





  // Delete badge


  deleteBadge: {


    position: 'absolute',


    top: spacing.sm,


    left: spacing.sm,


    width: 28,


    height: 28,


    borderRadius: 14,


    backgroundColor: colors.destructive,


    alignItems: 'center',


    justifyContent: 'center',


  },





  // Empty state


  emptyState: {


    alignItems: 'center',


    paddingTop: spacing.xxxl * 2,


    gap: spacing.sm,


  },


  emptyTitle: { fontSize: fontSizes.lg, fontFamily: 'Tajawal_800ExtraBold', color: colors.textPrimary, textAlign: 'center' },


  emptySub: { fontSize: fontSizes.sm, color: colors.textSecondary, textAlign: 'center', paddingHorizontal: spacing.xl },


  emptyBtn: {


    marginTop: spacing.md,


    backgroundColor: colors.primary,


    borderRadius: radii.pill,


    paddingVertical: spacing.sm + 2,


    paddingHorizontal: spacing.xl,


  },


  emptyBtnTxt: { color: colors.white, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md },





  // Toast


  toast: {


    position: 'absolute',


    bottom: 90,


    alignSelf: 'center',


    backgroundColor: colors.textPrimary,


    borderRadius: radii.pill,


    paddingVertical: spacing.sm,


    paddingHorizontal: spacing.lg,


  },


  toastTxt: { color: colors.white, fontSize: fontSizes.sm, fontFamily: 'Tajawal_700Bold' },





  // Modal overlay


  modalOverlay: {


    ...StyleSheet.absoluteFillObject,


    backgroundColor: 'rgba(0,0,0,0.4)',


  },





  // Delete action sheet


  actionSheet: {


    position: 'absolute',


    bottom: 40,


    left: spacing.lg,


    right: spacing.lg,


    backgroundColor: colors.white,


    borderRadius: radii.xl,


    overflow: 'hidden',


  },


  actionSheetTop: { padding: spacing.lg, alignItems: 'center' },


  actionSheetTitle: {


    fontSize: fontSizes.lg,


    fontFamily: 'Tajawal_800ExtraBold',


    color: colors.textPrimary,


    textAlign: 'center',


    marginBottom: spacing.xs,


  },


  actionSheetBody: {


    fontSize: fontSizes.sm,


    color: colors.textSecondary,


    textAlign: 'center',


    lineHeight: 20,


  },


  actionSheetDivider: { height: 1, backgroundColor: colors.border },


  actionSheetBtn: { paddingVertical: spacing.md + 2, alignItems: 'center' },


  actionSheetBtnRed: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: colors.destructive },


  actionSheetBtnBlue: { fontSize: fontSizes.md, fontFamily: 'Tajawal_700Bold', color: '#007AFF' },





  // Add sheet


  addSheetWrap: {


    position: 'absolute',


    bottom: 0,


    left: 0,


    right: 0,


  },


  addSheet: {


    backgroundColor: colors.white,


    borderTopLeftRadius: radii.xl,


    borderTopRightRadius: radii.xl,


    paddingHorizontal: spacing.lg,


    paddingTop: spacing.sm,


  },


  sheetHandle: {


    width: 40,


    height: 4,


    backgroundColor: '#D1C9C4',


    borderRadius: 2,


    alignSelf: 'center',


    marginBottom: spacing.md,


  },


  addSheetHeader: {


    flexDirection: 'row',


    alignItems: 'center',


    justifyContent: 'space-between',


    marginBottom: spacing.lg,


  },


  addSheetTitle: {


    fontSize: fontSizes.lg,


    fontFamily: 'Tajawal_800ExtraBold',


    color: colors.textPrimary,


    textAlign: 'center',


  },


  addSheetClose: {


    fontSize: 26,


    fontFamily: 'Tajawal_700Bold',


    color: colors.textSecondary,


    lineHeight: 28,


  },


  addSheetSave: {


    fontSize: fontSizes.md,


    fontFamily: 'Tajawal_700Bold',


    color: colors.primary,


  },


  addSheetSaveDisabled: { opacity: 0.35 },





  inputLabel: {


    fontSize: fontSizes.sm,


    fontFamily: 'Tajawal_700Bold',


    color: colors.textSecondary,


    textAlign: 'right',


    marginBottom: spacing.sm,


  },


  inputRow: {


    flexDirection: 'row',


    alignItems: 'center',


    backgroundColor: colors.surface,


    borderWidth: 1,


    borderColor: colors.border,


    borderRadius: radii.md,


    paddingHorizontal: spacing.md,


    paddingVertical: spacing.sm,


    marginBottom: spacing.lg,


    gap: spacing.sm,


  },


  textInput: {


    flex: 1,


    fontSize: fontSizes.md,


    color: colors.textPrimary,


    textAlign: 'right',


  },


  clearIcon: { fontSize: 16, color: colors.textMuted },





  addSheetCta: {


    backgroundColor: colors.primary,


    borderRadius: radii.pill,


    paddingVertical: spacing.md,


    alignItems: 'center',


    marginBottom: spacing.sm,


  },


  addSheetCtaDisabled: { opacity: 0.45 },


  addSheetCtaTxt: { color: colors.white, fontFamily: 'Tajawal_700Bold', fontSize: fontSizes.md },


});
