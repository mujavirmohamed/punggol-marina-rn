export interface Event {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    category: 'Community' | 'Sports' | 'Workshop' | 'Festival';
    image: string;
    description: string;
    price: string;
    capacity: number;
    registered: number;
}

export const EVENTS: Event[] = [
    {
        id: '1',
        title: 'Punggol Marina Family Day',
        date: '2025-12-15',
        time: '09:00 AM - 05:00 PM',
        location: 'Punggol Marina Common Green',
        category: 'Festival',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop',
        description: 'Join us for a day of fun, games, and bonding with your neighbors! There will be bouncy castles, food stalls, and lucky draws.',
        price: 'Free',
        capacity: 500,
        registered: 342,
    },
    {
        id: '2',
        title: 'Zumba Fitness by the Bay',
        date: '2025-11-25',
        time: '07:30 PM - 08:30 PM',
        location: 'Waterfront Promenade',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
        description: 'Get fit and energetic with our weekly Zumba sessions. Suitable for all ages and fitness levels.',
        price: '$5.00',
        capacity: 50,
        registered: 45,
    },
    {
        id: '3',
        title: 'Terrarium Making Workshop',
        date: '2025-12-05',
        time: '10:00 AM - 12:00 PM',
        location: 'RN Centre Multi-Purpose Room',
        category: 'Workshop',
        image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2070&auto=format&fit=crop',
        description: 'Learn how to create your own mini garden in a jar. All materials provided.',
        price: '$15.00',
        capacity: 20,
        registered: 12,
    },
    {
        id: '4',
        title: 'Community brisk Walk',
        date: '2025-11-30',
        time: '08:00 AM - 09:30 AM',
        location: 'Meeting Point: Block 123 Pavilion',
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=2070&auto=format&fit=crop',
        description: 'A healthy morning walk around the beautiful Punggol Waterway. Meet your neighbors and stay healthy!',
        price: 'Free',
        capacity: 100,
        registered: 28,
    },
];

export interface Facility {
    id: string;
    name: string;
    type: 'BBQ Pit' | 'Function Room' | 'Sports Court' | 'Karaoke Room';
    location: string;
    capacity: number;
    pricePerHour: string;
    image: string;
    description: string;
    amenities: string[];
}

export const FACILITIES: Facility[] = [
    {
        id: 'f1',
        name: 'BBQ Pit 1 (Waterfront)',
        type: 'BBQ Pit',
        location: 'Near Block 125',
        capacity: 20,
        pricePerHour: '$20.00',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop',
        description: 'Enjoy a scenic BBQ by the waterfront. Perfect for family gatherings and birthday parties.',
        amenities: ['Grill Pit', 'Washing Point', 'Benches', 'Shelter'],
    },
    {
        id: 'f2',
        name: 'Multi-Purpose Function Room',
        type: 'Function Room',
        location: 'RN Centre, Level 1',
        capacity: 50,
        pricePerHour: '$50.00',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop',
        description: 'Fully air-conditioned room suitable for meetings, workshops, and small parties.',
        amenities: ['Air Conditioning', 'Projector', 'Sound System', 'Tables & Chairs'],
    },
    {
        id: 'f3',
        name: 'Badminton Court',
        type: 'Sports Court',
        location: 'Block 122 Void Deck',
        capacity: 4,
        pricePerHour: '$5.00',
        image: 'https://images.unsplash.com/photo-1626224583764-8478ab2e1539?q=80&w=2070&auto=format&fit=crop',
        description: 'Standard badminton court. Please bring your own nets and rackets.',
        amenities: ['Lighting', 'Non-slip Flooring'],
    },
    {
        id: 'f4',
        name: 'Karaoke Room',
        type: 'Karaoke Room',
        location: 'RN Centre, Level 2',
        capacity: 8,
        pricePerHour: '$15.00',
        image: 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop',
        description: 'Soundproof room with the latest karaoke system and song library.',
        amenities: ['Karaoke System', 'Microphones', 'Sofa', 'Air Conditioning'],
    },
];
