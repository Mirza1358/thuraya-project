const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
    // Land Voice
    {
        name: "Thuraya XT-PRO DUAL",
        description: "Dual mode, dual SIM satellite & GSM phone.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-voice%2Fxt-pro-dual%2Fnew-project-(1).ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D6C284990B6D639A833DD1D95F77D423DC8273326&w=1920&q=75",
        category: "land-voice",
        categoryTitle: "Land Voice"
    },
    {
        name: "Thuraya X5-Touch",
        description: "The world's first Android™ based satellite & GSM phone.",
        image: "https://m.media-amazon.com/images/I/31qbp62zDRL._AC_.jpg",
        category: "land-voice",
        categoryTitle: "Land Voice"
    },
    {
        name: "Thuraya XT-PRO",
        description: "Designed for professional users.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-voice%2Fxt-pro%2Fxt-pro-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D322F921FACCB789A028B8D9B6A738127F6AE771D&w=1920&q=75",
        category: "land-voice",
        categoryTitle: "Land Voice"
    },
    {
        name: "Thuraya XT-LITE",
        description: "Reliable satellite connectivity for cost-conscious users.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-voice%2Fxt-lite%2Fxt-lite-angle.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D8332637455BC62CF593EF54D3C70159A3D94C1AA&w=1920&q=75",
        category: "land-voice",
        categoryTitle: "Land Voice"
    },
    {
        name: "Thuraya SKYPHONE",
        description: "The first-ever universal smartphone with cellular and satellite connectivity SKYPHONE",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2FSkyphone%2Fimages%2Fbackground%2Fpic-profile-2.png&w=1920&q=75",
        category: "land-voice",
        categoryTitle: "Land Voice"
    },

    // Land Data
    {
        name: "Thuraya IP+",
        description: "Compact, lightweight satellite broadband terminal.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-data%2Fip-plus%2Fip1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D2D134B1D4CD4713180D5D75B47D4DFE1ADD2A5A8&w=1920&q=75",
        category: "land-data",
        categoryTitle: "Land Data"
    },
    {
        name: "Thuraya IP Voyager",
        description: "High-quality vehicular satellite terminal.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-data%2Fvoyager-ip%2Fvoyager-ip-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D5BF5E6095A3F860BF43742903660C86E1308EF11&w=1920&q=75",
        category: "land-data",
        categoryTitle: "Land Data"
    },
    {
        name: "Thuraya WE",
        description: "Dual mode Satellite & LTE hotspot.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-data%2Fwe%2Fwe_1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DB7C7AAAA175D07B711D8DDD22340225D7096EF10&w=1920&q=75",
        category: "land-data",
        categoryTitle: "Land Data"
    },
    {
        name: "Thuraya MCD VOYAGER",
        description: "Thuraya MCD Voyager is a ‘Mobile Communications Device’ that delivers superior mobility without compromising on connectivity.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-data%2Fmcd-voyager%2Fmcd-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D8E32261D80569339A0CD6AC19839BC04CB3A7D20&w=1920&q=75",
        category: "land-data",
        categoryTitle: "Land Data"
    },
    {
        name: "Thuraya GSM",
        description: "The innovative Thuraya GSM Solution provides added convenience for users needing to communicate outside of the GSM network range.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fland-data%2Fthuraya-gsm%2Fthuraya-gsm-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DE0328873C9C7D2048E48F7E8C74ED3DCCD42C249&w=1920&q=75",
        category: "land-data",
        categoryTitle: "Land Data"
    },

    // Marine
    {
        name: "Thuraya MBH",
        description: "Data service: Standard IP – Up to 300/100kbps (Download/Upload) • Built-in satellite modem with Wi-Fi • Tracking and geofencing functionality",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fmarine%2Fmbh%2Fmbh_1_m.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D56F4DC870249BA17C2042504BAD350A35A3B8C91&w=1920&q=75",
        category: "marine",
        categoryTitle: "Marine"
    },
    {
        name: "Thuraya Marinstar",
        description: "Most affordable maritime satellite voice solution with tracking and monitoring capabilities",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fmarine%2Fmarinestar%2Fmarinestar-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DC15260AE7A65FFF7CF29FA882C625D16A7FA5098&w=1920&q=75",
        category: "marine",
        categoryTitle: "Marine"
    },
    {
        name: "Thuraya Orion IP",
        description: "Thuraya Orion IP is a maritime-specific broadband terminal manufactured by Hughes Network Systems which supports broadband data.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fmarine%2Forion-ip%2Forion---ip---1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D62A3A673FBDDA946736CE0FD315F6DA21168BCF6&w=1920&q=75",
        category: "marine",
        categoryTitle: "Marine"
    },

    // Aero
    {
        name: "HDR Fixed Flange",
        description: "In- flight connectivity for ISR, SAR, and business aviation The Aero System TH- SDU FLANGE is an SDU with a flange mount component, designed for small ISR fixed - wing platforms and all rotary platforms.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Faero%2Fhdr-fixed-flange%2Fth-dlna.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D7F2FB1555F9E181CA0A08F535B62EDBB4FE0D663&w=1920&q=75",
        category: "aero",
        categoryTitle: "Aero"
    },
    {
        name: "HDR Heli",
        description: "The Aero System HDR HELI enhances in-flight performance with affordable access to increased high speed data.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Faero%2Fhdr-heli%2Fth-hga-6500.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DBD3BCDBF2605DCD3BC81091F7B44B805D258A4DE&w=1920&q=75",
        category: "aero",
        categoryTitle: "Aero"
    },

    // M2M
    {
        name: "Thuraya T2M-DUAL",
        description: "Dual mode terminal for fleet management.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fm2m%2Ft2m-dual.ashx%3Fh%3D323%26la%3Den%26w%3D432%26hash%3D9F740DC5DF1ACE92DBC8463703E5B93E3110B852&w=1920&q=75",
        category: "m2m",
        categoryTitle: "M2M"
    },
    {
        name: "Thuraya FT2225",
        description: "L-band satellite M2M terminal.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fm2m%2Fft2225.ashx%3Fh%3D327%26la%3Den%26w%3D432%26hash%3DFB3C7212684264ED0BDC817F91E9E529F6402B75&w=1920&q=75",
        category: "m2m",
        categoryTitle: "M2M"
    },

    // Legacy
    {
        name: "Thuraya XT",
        description: "Rugged satellite phone.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Flegacy%2Fthuraya-xt%2Fxt-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D3B27C3A47B3B773FBF5ED63D4BD20AD11BF6BDF9&w=1920&q=75",
        category: "legacy",
        categoryTitle: "Legacy"
    },
    {
        name: "Thuraya XT-DUAL",
        description: "Original dual mode phone.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Flegacy%2Fthuraya-xt-dual%2Fxt-dual.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DB82364A224DF17EE1851D7DF03FADCC2ACD83752&w=1920&q=75",
        category: "legacy",
        categoryTitle: "Legacy"
    },
    {
        name: "Thuraya IP",
        description: "First generation IP terminal.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Flegacy%2Fthuraya-ip%2Fmodem-4_0.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3D447FB57426016E4A9CBE1E37317B8ACCBF19B94F&w=1920&q=75",
        category: "legacy",
        categoryTitle: "Legacy"
    },

    // Certified (Third Party) - Using generic titles/descriptions as user didn't specific real items differently
    {
        name: "NaviSat",
        description: "Secure communications for government users.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fproducts%2Fcertified%2Fcertified-1.ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DDC765C199633BE425FF5AA7DC8E95BBECDE35FA5&w=1920&q=75",
        category: "certified",
        categoryTitle: "Certified"
    },
    {
        name: "RTS",
        description: "The Result Transmitting System (RTS) via Thuraya is a state of the art tablet-size device used for transmitting election results.",
        image: "https://www.thuraya.com.pk/_next/image?url=https%3A%2F%2Fwww.thuraya.com%2F-%2Fmedia%2Fthuraya%2Fdownloads%2Fproducts-downloads%2Fcertified%2Fthuraya-rts%2Fnew-project-(6).ashx%3Fh%3D380%26la%3Den%26w%3D290%26hash%3DF4924288A8A940ED9BDDAC00EAF84EA62B0693FB&w=1920&q=75",
        category: "certified",
        categoryTitle: "Certified"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Clear existing data
        await Product.deleteMany({});
        console.log('Cleared existing products');

        // Insert new data
        await Product.insertMany(products);
        console.log('Products seeded successfully');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
