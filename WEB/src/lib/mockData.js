// ─────────────────────────────────────────────────────────────────────────────
// Mock data shaped EXACTLY per the PRD / Supabase schema.
// Replace every data-fetch call with the matching array/object here.
// When Supabase is wired, just swap out the import.
// ─────────────────────────────────────────────────────────────────────────────

// ── profiles ─────────────────────────────────────────────────────────────────
// Table: profiles (id, full_name, email, role, gender, phone, avatar_url)
export const mockProfiles = [
  {
    id: 'u-001',
    full_name: 'Ankan Bhattacharya',
    email: 'ankan@student.gmit.edu',
    role: 'student',
    gender: 'male',
    phone: '+91 98765 43210',
    avatar_url: null,
  },
  {
    id: 'u-002',
    full_name: 'Priya Sharma',
    email: 'priya@student.gmit.edu',
    role: 'student',
    gender: 'female',
    phone: '+91 87654 32109',
    avatar_url: null,
  },
  {
    id: 'u-003',
    full_name: 'Ramesh Gupta',
    email: 'ramesh.g@owner.com',
    role: 'owner',
    gender: 'male',
    phone: '+91 76543 21098',
    avatar_url: null,
  },
  {
    id: 'u-004',
    full_name: 'Sunita Rao',
    email: 'sunita@student.gmit.edu',
    role: 'student',
    gender: 'female',
    phone: '+91 65432 10987',
    avatar_url: null,
  },
  {
    id: 'u-005',
    full_name: 'Karan Mehta',
    email: 'karan@student.gmit.edu',
    role: 'student',
    gender: 'male',
    phone: '+91 54321 09876',
    avatar_url: null,
  },
  {
    id: 'u-admin',
    full_name: 'Admin User',
    email: 'admin@gmit.edu',
    role: 'admin',
    gender: null,
    phone: null,
    avatar_url: null,
  },
];

// Currently "logged-in" user (student by default — change role to test guards)
export const currentUser = mockProfiles[0];

// ── properties ────────────────────────────────────────────────────────────────
// Table: properties (id, owner_id, name, address, city, latitude, longitude,
//   gender_allowed, monthly_rent_min, monthly_rent_max, photos[], amenities[],
//   avg_rating, total_reviews, is_verified, created_at)
export const mockProperties = [
  {
    id: 'prop-001',
    owner_id: 'u-003',
    name: 'White House Boys Hostel',
    address: 'GMIT Road, Balarampur, Baruipur',
    city: 'Kolkata',
    area: 'Balarampur',
    latitude: 22.3620,
    longitude: 88.4315,
    gender_allowed: 'male',
    monthly_rent_min: 4200,
    monthly_rent_max: 6500,
    photos: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&q=80',
    ],
    amenities: ['WiFi', 'Mess', 'Laundry', 'CCTV', 'Water Purifier', 'Parking', 'Study Room'],
    avg_rating: 4.6,
    total_reviews: 38,
    is_verified: true,
    created_at: '2025-06-01T00:00:00Z',
    distance_km: 0.2,
    distance_from_college: '0.2 km (3 min walk to GMIT Gate 1)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=White+House+Boys+Hostel+GMIT+Road+Balarampur+Baruipur',
  },
  {
    id: 'prop-002',
    owner_id: 'u-003',
    name: 'Laltu Boys Hostel & Mess',
    address: 'GMIT Road, Balarampur, Baruipur',
    city: 'Kolkata',
    area: 'Balarampur',
    latitude: 22.3625,
    longitude: 88.4310,
    gender_allowed: 'male',
    monthly_rent_min: 4000,
    monthly_rent_max: 6000,
    photos: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
      'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800&q=80',
    ],
    amenities: ['WiFi', 'Mess', 'Power Backup', 'CCTV', 'Water Purifier'],
    avg_rating: 4.3,
    total_reviews: 29,
    is_verified: true,
    created_at: '2025-05-15T00:00:00Z',
    distance_km: 0.3,
    distance_from_college: '0.3 km (4 min walk to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Laltu+Boys+Hostel+GMIT+Road+Balarampur+Baruipur',
  },
  {
    id: 'prop-003',
    owner_id: 'u-003',
    name: 'Maa Laxmi Home Stay & Mess',
    address: 'GMIT Road, Balarampur, Baruipur',
    city: 'Kolkata',
    area: 'Balarampur',
    latitude: 22.3630,
    longitude: 88.4305,
    gender_allowed: 'any',
    monthly_rent_min: 4500,
    monthly_rent_max: 7500,
    photos: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      'https://images.unsplash.com/photo-1560448075-57d0285fc80c?w=800&q=80',
    ],
    amenities: ['WiFi', 'Mess', 'Geyser', 'CCTV', 'Laundry', 'Security Guard'],
    avg_rating: 4.5,
    total_reviews: 24,
    is_verified: true,
    created_at: '2025-07-01T00:00:00Z',
    distance_km: 0.4,
    distance_from_college: '0.4 km (5 min walk to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Maa+Laxmi+Home+Stay+GMIT+Road+Balarampur+Baruipur',
  },
  {
    id: 'prop-004',
    owner_id: 'u-003',
    name: 'Moupriya Boys Hostel',
    address: 'Balarampur Main Road, Near GMIT Campus',
    city: 'Kolkata',
    area: 'Balarampur',
    latitude: 22.3645,
    longitude: 88.4290,
    gender_allowed: 'male',
    monthly_rent_min: 3800,
    monthly_rent_max: 5500,
    photos: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=800&q=80',
    ],
    amenities: ['WiFi', 'Mess', 'Study Room', 'CCTV', 'Parking'],
    avg_rating: 4.1,
    total_reviews: 17,
    is_verified: true,
    created_at: '2025-08-01T00:00:00Z',
    distance_km: 0.6,
    distance_from_college: '0.6 km (8 min walk to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Moupriya+Boys+Hostel+Balarampur+Baruipur',
  },
  {
    id: 'prop-005',
    owner_id: 'u-003',
    name: 'Diya\'s Girls PG & Mess',
    address: 'Subuddhipur, Near Baruipur Station Road',
    city: 'Kolkata',
    area: 'Baruipur',
    latitude: 22.3670,
    longitude: 88.4390,
    gender_allowed: 'female',
    monthly_rent_min: 5500,
    monthly_rent_max: 8500,
    photos: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Mess', 'Security Guard', 'CCTV', 'Geyser', 'Power Backup'],
    avg_rating: 4.7,
    total_reviews: 45,
    is_verified: true,
    created_at: '2025-05-15T00:00:00Z',
    distance_km: 1.5,
    distance_from_college: '1.5 km (5 min auto to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Diya\'s+PG+Subuddhipur+Baruipur',
  },
  {
    id: 'prop-006',
    owner_id: 'u-003',
    name: 'Swapnanir Student House & Hostel',
    address: 'Madarat Road, Near South Polytechnic',
    city: 'Kolkata',
    area: 'Baruipur',
    latitude: 22.3710,
    longitude: 88.4410,
    gender_allowed: 'any',
    monthly_rent_min: 5000,
    monthly_rent_max: 9000,
    photos: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80',
    ],
    amenities: ['WiFi', 'Mess', 'AC', 'CCTV', 'Housekeeping', 'Power Backup'],
    avg_rating: 4.4,
    total_reviews: 21,
    is_verified: true,
    created_at: '2025-07-20T00:00:00Z',
    distance_km: 1.8,
    distance_from_college: '1.8 km (7 min auto to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Swapnanir+House+Madarat+Road+Baruipur',
  },
  {
    id: 'prop-007',
    owner_id: 'u-003',
    name: 'Tapas Tara Paying Guest & Mess',
    address: 'Station Road, Baruipur Town',
    city: 'Kolkata',
    area: 'Baruipur',
    latitude: 22.3600,
    longitude: 88.4450,
    gender_allowed: 'male',
    monthly_rent_min: 4000,
    monthly_rent_max: 6500,
    photos: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    ],
    amenities: ['WiFi', 'Mess', 'Water Purifier', 'CCTV', 'Parking'],
    avg_rating: 4.2,
    total_reviews: 15,
    is_verified: true,
    created_at: '2025-08-05T00:00:00Z',
    distance_km: 2.5,
    distance_from_college: '2.5 km (10 min ride to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Tapas+Tara+Paying+Guest+Baruipur',
  },
  {
    id: 'prop-008',
    owner_id: 'u-003',
    name: 'Geetanjali Garden Co-living PG',
    address: 'Kulpi Road, Baruipur',
    city: 'Kolkata',
    area: 'Baruipur',
    latitude: 22.3550,
    longitude: 88.4480,
    gender_allowed: 'any',
    monthly_rent_min: 6500,
    monthly_rent_max: 11000,
    photos: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80',
      'https://images.unsplash.com/photo-1560448075-57d0285fc80c?w=800&q=80',
    ],
    amenities: ['WiFi', 'AC', 'Mess', 'Gym', 'CCTV', 'Garden', 'Power Backup'],
    avg_rating: 4.8,
    total_reviews: 31,
    is_verified: true,
    created_at: '2025-04-01T00:00:00Z',
    distance_km: 3.2,
    distance_from_college: '3.2 km (12 min ride to GMIT)',
    google_maps_url: 'https://www.google.com/maps/search/?api=1&query=Geetanjali+Garden+PG+Baruipur',
  },
];

// ── rooms ─────────────────────────────────────────────────────────────────────
// Table: rooms (id, property_id, room_number, capacity, occupied_count,
//   monthly_rent, status, floor, room_type, photos[])
export const mockRooms = [
  { id: 'room-001', property_id: 'prop-001', room_number: '101', capacity: 2, occupied_count: 1, monthly_rent: 4500, status: 'available', floor: 1, room_type: 'double' },
  { id: 'room-002', property_id: 'prop-001', room_number: '102', capacity: 1, occupied_count: 1, monthly_rent: 7000, status: 'occupied', floor: 1, room_type: 'single' },
  { id: 'room-003', property_id: 'prop-001', room_number: '201', capacity: 3, occupied_count: 2, monthly_rent: 4200, status: 'available', floor: 2, room_type: 'triple' },
  { id: 'room-004', property_id: 'prop-001', room_number: '202', capacity: 2, occupied_count: 2, monthly_rent: 5000, status: 'occupied', floor: 2, room_type: 'double' },
  { id: 'room-005', property_id: 'prop-001', room_number: '301', capacity: 1, occupied_count: 0, monthly_rent: 7000, status: 'available', floor: 3, room_type: 'single' },
  { id: 'room-006', property_id: 'prop-002', room_number: 'A1', capacity: 2, occupied_count: 1, monthly_rent: 5000, status: 'available', floor: 1, room_type: 'double' },
  { id: 'room-007', property_id: 'prop-002', room_number: 'A2', capacity: 1, occupied_count: 1, monthly_rent: 8500, status: 'occupied', floor: 1, room_type: 'single' },
  { id: 'room-008', property_id: 'prop-002', room_number: 'B1', capacity: 3, occupied_count: 0, monthly_rent: 5500, status: 'available', floor: 2, room_type: 'triple' },
  { id: 'room-009', property_id: 'prop-003', room_number: '1A', capacity: 2, occupied_count: 0, monthly_rent: 6000, status: 'available', floor: 1, room_type: 'double' },
  { id: 'room-010', property_id: 'prop-003', room_number: '2B', capacity: 1, occupied_count: 1, monthly_rent: 10000, status: 'occupied', floor: 2, room_type: 'single' },
  { id: 'room-011', property_id: 'prop-006', room_number: 'S-01', capacity: 1, occupied_count: 0, monthly_rent: 12000, status: 'available', floor: 1, room_type: 'single' },
  { id: 'room-012', property_id: 'prop-006', room_number: 'D-01', capacity: 2, occupied_count: 1, monthly_rent: 8500, status: 'available', floor: 1, room_type: 'double' },
];

// ── bookings ──────────────────────────────────────────────────────────────────
// Table: bookings (id, student_id, room_id, property_id, check_in, check_out,
//   status, total_amount, razorpay_order_id, razorpay_payment_id, created_at,
//   locked_until)
export const mockBookings = [
  {
    id: 'bk-001',
    student_id: 'u-001',
    room_id: 'room-001',
    property_id: 'prop-001',
    check_in: '2026-08-01',
    check_out: '2026-11-01',
    status: 'CONFIRMED',
    total_amount: 13500,
    razorpay_order_id: 'order_test_001',
    razorpay_payment_id: 'pay_test_001',
    created_at: '2026-07-28T10:30:00Z',
    locked_until: null,
    // Joined data
    room: mockRooms[0],
    property: { name: 'Sunrise PG for Boys', address: '12, MG Road, Near GMIT Gate 2' },
  },
  {
    id: 'bk-002',
    student_id: 'u-001',
    room_id: 'room-009',
    property_id: 'prop-003',
    check_in: '2026-09-01',
    check_out: '2027-03-01',
    status: 'PENDING',
    total_amount: 36000,
    razorpay_order_id: null,
    razorpay_payment_id: null,
    created_at: '2026-08-05T14:00:00Z',
    locked_until: '2026-08-05T14:10:00Z',
    room: mockRooms[8],
    property: { name: "Scholar's Den — Co-living", address: '3B, Infocity Road, Patia' },
  },
  {
    id: 'bk-003',
    student_id: 'u-001',
    room_id: 'room-007',
    property_id: 'prop-002',
    check_in: '2026-01-01',
    check_out: '2026-06-01',
    status: 'FAILED',
    total_amount: 25000,
    razorpay_order_id: 'order_test_003',
    razorpay_payment_id: null,
    created_at: '2025-12-20T09:00:00Z',
    locked_until: null,
    room: mockRooms[6],
    property: { name: 'Green Villa Girls Hostel', address: '7, College Street, Palasuni' },
  },
  {
    id: 'bk-004',
    student_id: 'u-002',
    room_id: 'room-006',
    property_id: 'prop-002',
    check_in: '2026-07-15',
    check_out: '2027-01-15',
    status: 'CONFIRMED',
    total_amount: 30000,
    razorpay_order_id: 'order_test_004',
    razorpay_payment_id: 'pay_test_004',
    created_at: '2026-07-10T11:00:00Z',
    locked_until: null,
    room: mockRooms[5],
    property: { name: 'Green Villa Girls Hostel', address: '7, College Street, Palasuni' },
  },
];

// ── mess_menu ─────────────────────────────────────────────────────────────────
// Table: mess_menu (id, property_id, day_of_week, meal_type, items[])
// day_of_week: 0=Sunday … 6=Saturday
// meal_type: breakfast | lunch | snacks | dinner
export const mockMessMenu = [
  // Prop-001 — Sunrise PG
  { id: 'mm-001', property_id: 'prop-001', day_of_week: 1, meal_type: 'breakfast', items: ['Idli', 'Sambhar', 'Chutney', 'Tea'] },
  { id: 'mm-002', property_id: 'prop-001', day_of_week: 1, meal_type: 'lunch', items: ['Rice', 'Dal', 'Sabzi', 'Roti', 'Salad'] },
  { id: 'mm-003', property_id: 'prop-001', day_of_week: 1, meal_type: 'snacks', items: ['Samosa', 'Tea'] },
  { id: 'mm-004', property_id: 'prop-001', day_of_week: 1, meal_type: 'dinner', items: ['Roti', 'Paneer Curry', 'Rice', 'Dal'] },
  { id: 'mm-005', property_id: 'prop-001', day_of_week: 2, meal_type: 'breakfast', items: ['Poha', 'Boiled Eggs', 'Tea', 'Banana'] },
  { id: 'mm-006', property_id: 'prop-001', day_of_week: 2, meal_type: 'lunch', items: ['Rice', 'Fish Curry', 'Roti', 'Dal', 'Raita'] },
  { id: 'mm-007', property_id: 'prop-001', day_of_week: 2, meal_type: 'snacks', items: ['Bread Pakora', 'Tea'] },
  { id: 'mm-008', property_id: 'prop-001', day_of_week: 2, meal_type: 'dinner', items: ['Chapati', 'Mixed Veg', 'Dal Fry', 'Rice'] },
  { id: 'mm-009', property_id: 'prop-001', day_of_week: 3, meal_type: 'breakfast', items: ['Dosa', 'Coconut Chutney', 'Sambhar', 'Coffee'] },
  { id: 'mm-010', property_id: 'prop-001', day_of_week: 3, meal_type: 'lunch', items: ['Rice', 'Rajma', 'Roti', 'Salad', 'Curd'] },
  { id: 'mm-011', property_id: 'prop-001', day_of_week: 3, meal_type: 'snacks', items: ['Biscuits', 'Tea'] },
  { id: 'mm-012', property_id: 'prop-001', day_of_week: 3, meal_type: 'dinner', items: ['Roti', 'Aloo Matar', 'Dal Tadka', 'Rice'] },
  { id: 'mm-013', property_id: 'prop-001', day_of_week: 4, meal_type: 'breakfast', items: ['Upma', 'Pickle', 'Tea'] },
  { id: 'mm-014', property_id: 'prop-001', day_of_week: 4, meal_type: 'lunch', items: ['Biryani', 'Raita', 'Salad', 'Papad'] },
  { id: 'mm-015', property_id: 'prop-001', day_of_week: 4, meal_type: 'snacks', items: ['Vada Pav', 'Tea'] },
  { id: 'mm-016', property_id: 'prop-001', day_of_week: 4, meal_type: 'dinner', items: ['Roti', 'Chana Masala', 'Rice', 'Dal'] },
  { id: 'mm-017', property_id: 'prop-001', day_of_week: 5, meal_type: 'breakfast', items: ['Paratha', 'Curd', 'Achar', 'Tea'] },
  { id: 'mm-018', property_id: 'prop-001', day_of_week: 5, meal_type: 'lunch', items: ['Rice', 'Egg Curry', 'Roti', 'Dal', 'Salad'] },
  { id: 'mm-019', property_id: 'prop-001', day_of_week: 5, meal_type: 'snacks', items: ['Jalebi', 'Tea'] },
  { id: 'mm-020', property_id: 'prop-001', day_of_week: 5, meal_type: 'dinner', items: ['Roti', 'Palak Paneer', 'Rice', 'Dal'] },
  { id: 'mm-021', property_id: 'prop-001', day_of_week: 6, meal_type: 'breakfast', items: ['Puri', 'Aloo Sabzi', 'Tea'] },
  { id: 'mm-022', property_id: 'prop-001', day_of_week: 6, meal_type: 'lunch', items: ['Special Thali', 'Rice', 'Mutton Curry', 'Roti', 'Sweet'] },
  { id: 'mm-023', property_id: 'prop-001', day_of_week: 6, meal_type: 'snacks', items: ['Pakora', 'Chai'] },
  { id: 'mm-024', property_id: 'prop-001', day_of_week: 6, meal_type: 'dinner', items: ['Fried Rice', 'Manchurian', 'Noodles'] },
  { id: 'mm-025', property_id: 'prop-001', day_of_week: 0, meal_type: 'breakfast', items: ['Chole Bhature', 'Tea', 'Fruit'] },
  { id: 'mm-026', property_id: 'prop-001', day_of_week: 0, meal_type: 'lunch', items: ['Rice', 'Dal Makhani', 'Roti', 'Raita', 'Salad'] },
  { id: 'mm-027', property_id: 'prop-001', day_of_week: 0, meal_type: 'snacks', items: ['Kheer', 'Tea'] },
  { id: 'mm-028', property_id: 'prop-001', day_of_week: 0, meal_type: 'dinner', items: ['Roti', 'Shahi Paneer', 'Rice', 'Gulab Jamun'] },
];

// ── reviews ───────────────────────────────────────────────────────────────────
// Table: reviews (id, booking_id, student_id, property_id, rating, comment, created_at)
export const mockReviews = [
  {
    id: 'rv-001',
    booking_id: 'bk-001',
    student_id: 'u-001',
    property_id: 'prop-001',
    rating: 5,
    comment: 'Amazing place! The food quality is excellent and the WiFi is super fast. Very clean rooms. Would highly recommend to all GMIT students.',
    created_at: '2026-09-15T10:00:00Z',
    profile: { full_name: 'Ankan Bhattacharya', avatar_url: null },
  },
  {
    id: 'rv-002',
    booking_id: 'bk-004',
    student_id: 'u-002',
    property_id: 'prop-001',
    rating: 4,
    comment: 'Good value for money. The mess food is decent and management is responsive. A little noisy on weekends but overall great experience.',
    created_at: '2026-08-20T14:30:00Z',
    profile: { full_name: 'Priya Sharma', avatar_url: null },
  },
  {
    id: 'rv-003',
    booking_id: 'bk-003',
    student_id: 'u-004',
    property_id: 'prop-001',
    rating: 4,
    comment: 'Well-maintained property. The AC rooms are very comfortable. Staff is friendly and helpful.',
    created_at: '2026-07-01T09:00:00Z',
    profile: { full_name: 'Sunita Rao', avatar_url: null },
  },
  {
    id: 'rv-004',
    booking_id: null,
    student_id: 'u-005',
    property_id: 'prop-001',
    rating: 4,
    comment: 'Great location, just 5 minutes walk from the college gate. Security is tight which gives peace of mind.',
    created_at: '2026-06-10T16:00:00Z',
    profile: { full_name: 'Karan Mehta', avatar_url: null },
  },
];

// ── helper functions ──────────────────────────────────────────────────────────

export function getPropertyById(id) {
  return mockProperties.find((p) => p.id === id) ?? null;
}

export function getRoomsByProperty(propertyId) {
  return mockRooms.filter((r) => r.property_id === propertyId);
}

export function getMessMenuByProperty(propertyId) {
  return mockMessMenu.filter((m) => m.property_id === propertyId);
}

export function getReviewsByProperty(propertyId) {
  return mockReviews.filter((r) => r.property_id === propertyId);
}

export function getBookingsByStudent(studentId) {
  return mockBookings.filter((b) => b.student_id === studentId);
}

export function getBookingsByProperty(propertyId) {
  return mockBookings.filter((b) => b.property_id === propertyId);
}

export function getAvailableRooms(propertyId) {
  return mockRooms.filter(
    (r) => r.property_id === propertyId && r.status === 'available'
  );
}

// Stats for owner dashboard
export function getOwnerStats(ownerId) {
  const ownerProperties = mockProperties.filter((p) => p.owner_id === ownerId);
  const propIds = ownerProperties.map((p) => p.id);
  const allRooms = mockRooms.filter((r) => propIds.includes(r.property_id));
  const allBookings = mockBookings.filter((b) => propIds.includes(b.property_id));
  const confirmedBookings = allBookings.filter((b) => b.status === 'CONFIRMED');

  return {
    totalProperties: ownerProperties.length,
    totalRooms: allRooms.length,
    occupiedRooms: allRooms.filter((r) => r.status === 'occupied').length,
    availableRooms: allRooms.filter((r) => r.status === 'available').length,
    totalRevenue: confirmedBookings.reduce((sum, b) => sum + b.total_amount, 0),
    pendingBookings: allBookings.filter((b) => b.status === 'PENDING').length,
    recentBookings: allBookings.slice(0, 5),
  };
}

// All students for admin panel
export function getAllStudents() {
  return mockProfiles.filter((p) => p.role === 'student').map((student) => {
    const booking = mockBookings.find(
      (b) => b.student_id === student.id && b.status === 'CONFIRMED'
    );
    return {
      ...student,
      current_booking: booking ?? null,
      current_property: booking
        ? mockProperties.find((p) => p.id === booking.property_id)
        : null,
    };
  });
}

export const DAYS_OF_WEEK = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

export const MEAL_TYPES = ['breakfast', 'lunch', 'snacks', 'dinner'];

export const AMENITY_ICONS = {
  'WiFi': '📶',
  'AC': '❄️',
  'Mess': '🍽️',
  'Laundry': '👕',
  'CCTV': '📷',
  'Water Purifier': '💧',
  'Parking': '🚗',
  'Security Guard': '💂',
  'Geyser': '🚿',
  'Gym': '💪',
  'Study Room': '📚',
  'Housekeeping': '🧹',
  'Power Backup': '🔋',
  'Pool': '🏊',
  'Cafeteria': '☕',
};

export const BOOKING_STATUS_CONFIG = {
  PENDING:   { label: 'Pending',   color: 'warning' },
  CONFIRMED: { label: 'Confirmed', color: 'success' },
  FAILED:    { label: 'Failed',    color: 'danger'  },
  CANCELLED: { label: 'Cancelled', color: 'neutral' },
};
