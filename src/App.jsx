import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  Globe,
  Share2,
  Video,
  Building2,
  FlaskConical,
  Trophy,
  Music,
  Calendar,
} from 'lucide-react';
import { PerspectiveGallery } from '@/components/ui/perspective-gallery';
import { BeamBorder } from '@/components/ui/border-beam';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setCount(target);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

const SLIDES = [
  {
    src: '/campus-panorama.jpg',
    alt: 'New Little Flower EM School Campus Panorama',
  },
  {
    src: '/campus-activities.jpg',
    alt: 'Activity-Based Learning & Student Teamwork',
  },
  {
    src: '/campus-aerial.jpg',
    alt: 'Student House Formation & Campus Grounds',
  },
  {
    src: 'https://www.newlittleflowersschools.com/assets/Sliders/slider4.JPG',
    alt: 'School Event',
  },
];

const MILESTONES = [
  {
    year: '2016',
    title: 'Foundation Laid',
    description:
      'Established by the Phoenix Educational Society in Wyra, Khammam, to offer quality CBSE-affiliated education.',
  },
  {
    year: '2018',
    title: 'Expansion Begins',
    description:
      'Expanded to include primary and secondary classes, incorporating modern infrastructure and activity-based learning.',
  },
  {
    year: '2019–2020',
    title: 'Digital Leap',
    description:
      'Integrated e-learning platforms and virtual classrooms to adapt to modern digital learning environments.',
  },
  {
    year: '2023',
    title: 'Senior Secondary Milestone',
    description:
      'Achieved full CBSE senior secondary affiliation (ID: 3630271) and graduated the first senior secondary batch.',
  },
  {
    year: '2025 & Beyond',
    title: 'Future Ready',
    description:
      'Focused on continuous integration of innovative learning models and value-based education.',
  },
];

const CORE_VALUES = [
  {
    title: 'Compassion',
    description: 'Fostering empathy, kindness, and community support in every classroom.',
  },
  {
    title: 'Innovation',
    description: 'Encouraging critical thinking, problem-solving, and hands-on learning.',
  },
  {
    title: 'Integrity',
    description: 'Instilling honesty, responsibility, and strong ethical character.',
  },
];

const GALLERY_ITEMS = [
  {
    title: 'Our Campus',
    subtitle: 'Lions Vidya Nagar, Wyra',
    hue: 205,
    image: '/campus-panorama.jpg',
  },
  {
    title: 'Activity-Based Learning',
    subtitle: 'Teamwork & outdoor joy',
    hue: 145,
    image: '/campus-activities.jpg',
  },
  {
    title: 'JEE Adv, Mains & NEET',
    subtitle: 'National top rankers',
    hue: 210,
    image: '/results-jee-neet.jpg',
  },
  {
    title: 'EAPCET & B.Arch Ranks',
    subtitle: 'State-level excellence',
    hue: 220,
    image: '/results-eapcet.jpg',
  },
  {
    title: 'Inter & SSC Toppers',
    subtitle: 'State 2nd & top scores',
    hue: 200,
    image: '/results-inter-ssc.jpg',
  },
  {
    title: 'CBSE Class X Toppers',
    subtitle: 'District & All India ranks',
    hue: 190,
    image: '/results-cbse-x.jpg',
  },
  {
    title: 'Special Moments',
    subtitle: 'Celebrating learning & joy',
    hue: 150,
    image: 'https://www.newlittleflowersschools.com/assets/images/1.JPG',
  },
  {
    title: 'Campus Activities',
    subtitle: 'Togetherness & teamwork',
    hue: 40,
    image: 'https://www.newlittleflowersschools.com/assets/images/2.JPG',
  },
  {
    title: 'Student Life',
    subtitle: 'Growth & discovery',
    hue: 200,
    image: 'https://www.newlittleflowersschools.com/assets/images/3.JPG',
  },
  {
    title: 'Annual Events',
    subtitle: 'Creativity on stage',
    hue: 20,
    image: 'https://www.newlittleflowersschools.com/assets/images/4.JPG',
  },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Application Form',
    subtitle: 'Step 1 of 4',
    description:
      'Obtain the admission form directly from the school office in Lions Vidya Nagar, Wyra, or submit an online inquiry below.',
  },
  {
    step: '02',
    title: 'Submit Documents',
    subtitle: 'Step 2 of 4',
    description:
      'Fill out the application form and submit it along with the required documents and the initial admission registration fee.',
  },
  {
    step: '03',
    title: 'Entrance Test',
    subtitle: 'Step 3 of 4',
    description:
      'Students applying for Classes I and above appear for a friendly, simple baseline assessment.',
  },
  {
    step: '04',
    title: 'Admission Confirmed',
    subtitle: 'Step 4 of 4',
    description:
      'Pay the tuition fee and complete the remaining enrollment formalities to secure your child’s seat.',
  },
];

const REQUIRED_DOCS = [
  'Birth Certificate (Original + Copy)',
  'Previous Year Report Card / Marksheet',
  'Transfer Certificate (for Class II & above)',
  'Passport-size Photographs (Student & Parents)',
  'Aadhar Card Copy (Student & Parent)',
];

const ADMISSION_FAQS = [
  {
    q: 'Is there an entrance test for Nursery & Kindergarten?',
    a: 'No written test is required for Nursery and Kindergarten. Admission is based on age eligibility and an informal interaction with the child and parents.',
  },
  {
    q: 'When is the baseline assessment conducted for Class I and above?',
    a: 'Once the application form and documents are submitted, the school office schedules a simple baseline assessment in English, Mathematics, and General Awareness.',
  },
  {
    q: 'Is school transport available for nearby towns and villages?',
    a: 'Yes, safe GPS-enabled school buses operate across Wyra and surrounding areas in Khammam District.',
  },
];

const FEE_TIERS = [
  {
    tier: 'Primary',
    classes: 'Classes I – V',
    tuition: 25000,
    display: '₹25,000',
    note: 'Annual tuition fee including smart classroom & activity-based learning.',
  },
  {
    tier: 'Middle',
    classes: 'Classes VI – VIII',
    tuition: 30000,
    display: '₹30,000',
    note: 'Annual tuition fee including computer & science laboratory access.',
  },
  {
    tier: 'Secondary',
    classes: 'Classes IX – X',
    tuition: 35000,
    display: '₹35,000',
    note: 'Annual tuition fee including CBSE board & Olympiad preparation.',
  },
  {
    tier: 'Senior Secondary',
    classes: 'Classes XI – XII',
    tuition: 35000,
    display: '₹35,000',
    note: 'Annual tuition fee for Senior Secondary streams.',
  },
];

const ACADEMIC_STAGES = [
  {
    stage: 'Foundational',
    grades: 'Nursery – UKG',
    focus: 'Play-way & sensory discovery',
    highlights: [
      'Phonics, early numeracy, and storytelling',
      'Fine motor skills through art, music, and craft',
      'Zero-pressure, joyful classroom environment',
    ],
  },
  {
    stage: 'Primary',
    grades: 'Classes I – V',
    focus: 'Core literacy & curiosity',
    highlights: [
      'Activity-based CBSE English, Maths, EVS & Languages',
      'Smart board visual lessons and hands-on science',
      'Foundational Olympiad & reading clubs',
    ],
  },
  {
    stage: 'Middle',
    grades: 'Classes VI – VIII',
    focus: 'Analytical & lab-driven learning',
    highlights: [
      'Dedicated Science & Computer Laboratory sessions',
      'IIT Foundation & National Olympiad preparation',
      'Collaborative group projects and peer presentations',
    ],
  },
  {
    stage: 'Secondary & Sr. Sec',
    grades: 'Classes IX – XII',
    focus: 'Board & competitive readiness',
    highlights: [
      'Structured CBSE board exam & practical preparation',
      'Continuous assessments with personalized remedial support',
      'Career & stream counselling for higher education',
    ],
  },
];

const TEACHING_PILLARS = [
  {
    title: 'Activity-Based Learning',
    summary: 'Hands-on projects, experiments, and real-world applications.',
    detail:
      'Students learn by doing—connecting classroom concepts to experiments, models, and everyday problem-solving.',
  },
  {
    title: 'Digital Classrooms',
    summary: 'Smart boards, e-learning modules, and virtual laboratories.',
    detail:
      'Interactive audio-visual lessons and campus-wide internet bring complex science and math topics to life.',
  },
  {
    title: 'Collaborative Learning',
    summary: 'Group activities, peer teaching, and team-based projects.',
    detail:
      'Students build communication, leadership, and empathy through structured group work and club activities.',
  },
  {
    title: 'Continuous Assessment',
    summary: 'Regular testing, project evaluations, and structured feedback.',
    detail:
      'Consistent tracking and parent-teacher feedback ensure every child receives timely remedial or advanced support.',
  },
];

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  {
    label: 'Admission',
    dropdown: [
      { label: 'Admission Process', href: 'https://www.newlittleflowersschools.com/admission.php' },
      { label: 'Fee Structure', href: 'https://www.newlittleflowersschools.com/fee_structure.php' },
    ],
  },
  { label: 'Academics', href: '#academics' },
  {
    label: 'Disclosure',
    dropdown: [
      { label: 'Mandatory Public Disclosure', href: '#mandatory-disclosure' },
      { label: 'SARAS 7.0', href: '#saras' },
    ],
  },
  { label: 'Contact', href: '#contact-us' },
];

export default function App() {
  const [page, setPage] = useState(() => {
    if (window.location.hash === '#about') return 'about';
    if (window.location.hash === '#admission-process') return 'admission-process';
    if (window.location.hash === '#fee-structure') return 'fee-structure';
    if (window.location.hash === '#academics') return 'academics';
    if (window.location.hash === '#mandatory-disclosure') return 'mandatory-disclosure';
    if (window.location.hash === '#saras') return 'saras';
    if (window.location.hash === '#contact-us') return 'contact';
    return 'home';
  });
  const [selectedFeeTier, setSelectedFeeTier] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [activeAdmissionStep, setActiveAdmissionStep] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [activePillar, setActivePillar] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    contact: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState([]);
  const [admissionForm, setAdmissionForm] = useState({
    studentName: '',
    grade: 'Nursery / Kindergarten',
    parentName: '',
    phone: '',
    email: '',
  });
  const [admissionSubmitted, setAdmissionSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#about') setPage('about');
      else if (window.location.hash === '#admission-process') setPage('admission-process');
      else if (window.location.hash === '#fee-structure') setPage('fee-structure');
      else if (window.location.hash === '#academics') setPage('academics');
      else if (window.location.hash === '#mandatory-disclosure') setPage('mandatory-disclosure');
      else if (window.location.hash === '#saras') setPage('saras');
      else if (window.location.hash === '#contact-us') setPage('contact');
      else setPage('home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (targetPage, hash) => {
    setPage(targetPage);
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    if (hash) {
      window.location.hash = hash;
    } else {
      window.location.hash =
        targetPage === 'about'
          ? '#about'
          : targetPage === 'admission-process'
            ? '#admission-process'
            : targetPage === 'fee-structure'
              ? '#fee-structure'
              : targetPage === 'academics'
                ? '#academics'
                : targetPage === 'mandatory-disclosure'
                  ? '#mandatory-disclosure'
                  : targetPage === 'saras'
                    ? '#saras'
                    : targetPage === 'contact'
                      ? '#contact-us'
                      : '#home';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleDoc = (doc) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);

  return (
    <div id="home" className="min-h-screen flex flex-col bg-white text-[#1d1d1f] antialiased">
      {/* Minimal Apple-Style Frosted Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <img
              src="https://www.newlittleflowersschools.com/assets/images/logo.jpeg"
              alt="School Logo"
              className="w-9 h-9 object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-[#1d1d1f] whitespace-nowrap">
              New Little Flower EM School
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className="inline-flex items-center gap-1 py-2 text-sm font-medium text-[#1d1d1f]/80 hover:text-[#1d1d1f] whitespace-nowrap transition"
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-lg border border-black/5 py-1.5 z-50">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={(e) => {
                            if (sub.label === 'Admission Process') {
                              e.preventDefault();
                              navigateTo('admission-process');
                            } else if (sub.label === 'Fee Structure') {
                              e.preventDefault();
                              navigateTo('fee-structure');
                            } else if (sub.label === 'Mandatory Public Disclosure') {
                              e.preventDefault();
                              navigateTo('mandatory-disclosure');
                            } else if (sub.label === 'SARAS 7.0') {
                              e.preventDefault();
                              navigateTo('saras');
                            }
                          }}
                          target={
                            sub.href.startsWith('http') ? '_blank' : undefined
                          }
                          rel={
                            sub.href.startsWith('http') ? 'noreferrer' : undefined
                          }
                          className="block px-4 py-2 text-sm text-[#1d1d1f]/80 hover:bg-[#f5f5f7] hover:text-[#1d1d1f] transition"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    if (item.label === 'About') {
                      e.preventDefault();
                      navigateTo('about');
                    } else if (item.label === 'Academics') {
                      e.preventDefault();
                      navigateTo('academics');
                    } else if (item.label === 'Contact') {
                      e.preventDefault();
                      navigateTo('contact');
                    } else if (item.label === 'Home') {
                      e.preventDefault();
                      navigateTo('home');
                    } else if (page !== 'home') {
                      navigateTo('home', item.href);
                    }
                  }}
                  className={`py-2 text-sm whitespace-nowrap transition ${
                    (item.label === 'About' && page === 'about') ||
                    (item.label === 'Academics' && page === 'academics') ||
                    (item.label === 'Contact' && page === 'contact') ||
                    (item.label === 'Home' && page === 'home')
                      ? 'font-semibold text-[#1d1d1f]'
                      : 'font-medium text-[#1d1d1f]/80 hover:text-[#1d1d1f]'
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
            <button
              type="button"
              onClick={() => navigateTo('admission-process')}
              className="text-sm font-medium bg-[#0066cc] hover:bg-[#0052a3] text-white px-4 py-2 rounded-full whitespace-nowrap transition shadow-xs"
            >
              Apply Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-lg text-[#1d1d1f]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-black/5 px-6 py-4 space-y-2">
            {NAV_ITEMS.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="py-1">
                  <div className="text-xs font-semibold text-[#6e6e73] uppercase tracking-wider py-1">
                    {item.label}
                  </div>
                  <div className="pl-3 space-y-1">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        target={sub.href.startsWith('http') ? '_blank' : undefined}
                        rel={sub.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="block text-sm text-[#1d1d1f] py-1"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    if (item.label === 'About') {
                      e.preventDefault();
                      navigateTo('about');
                    } else if (item.label === 'Academics') {
                      e.preventDefault();
                      navigateTo('academics');
                    } else if (item.label === 'Home') {
                      e.preventDefault();
                      navigateTo('home');
                    } else {
                      setMobileMenuOpen(false);
                      if (page !== 'home') navigateTo('home', item.href);
                    }
                  }}
                  className="block text-sm text-[#1d1d1f] py-1.5"
                >
                  {item.label}
                </a>
              )
            )}
            <button
              type="button"
              onClick={() => navigateTo('admission-process')}
              className="mt-2 w-full text-center bg-[#0066cc] text-white text-sm font-medium py-2.5 rounded-full"
            >
              Apply Now
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {page === 'about' ? (
          /* Dedicated About Page (from about.php) */
          <div id="about" className="bg-white">
            {/* Full-Screen About Hero with Campus Aerial Photo */}
            <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#1d1d1f] text-white">
              <img
                src="/campus-aerial.jpg"
                alt="New Little Flower EM School Campus"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />

              <div className="relative z-10 max-w-5xl mx-auto w-full px-6 pt-20 sm:pt-28 text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/80 mb-3">
                  Phoenix Educational Society • CBSE ID 3630271
                </p>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
                  Empowering minds since 2016.
                </h1>
                <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
                  New Little Flower EM School in Wyra, Khammam, blends CBSE academic rigor with
                  activity-based learning and strong ethical values.
                </p>
              </div>

              {/* Frosted Glass Stats Bar at Bottom of Full-Screen Hero */}
              <div className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 pb-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-4 sm:p-6">
                  {[
                    { value: '2016', label: 'Foundation Laid' },
                    { value: '3630271', label: 'CBSE Affiliation' },
                    { value: '10,300+ m²', label: 'Campus Area' },
                    { value: 'Nursery – XII', label: 'Co-Educational' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center px-2">
                      <div className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs text-white/75 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Vision & Mission + Core Values + Journey */}
            <section className="py-16 bg-[#f5f5f7]">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                    <div className="bg-white rounded-3xl p-8 sm:p-10 h-full">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                        Our Vision
                      </span>
                      <p className="mt-4 text-lg sm:text-xl font-medium text-[#1d1d1f] leading-relaxed">
                        &ldquo;To create a dynamic learning community that inspires lifelong curiosity,
                        ethical leadership, and global awareness, empowering every student to reach
                        their fullest potential.&rdquo;
                      </p>
                    </div>
                  </BeamBorder>
                  <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                    <div className="bg-white rounded-3xl p-8 sm:p-10 h-full">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                        Our Mission
                      </span>
                      <p className="mt-4 text-lg sm:text-xl font-medium text-[#1d1d1f] leading-relaxed">
                        &ldquo;To deliver transformative education through innovative teaching,
                        character-building activities, and a supportive environment that fosters
                        academic excellence, emotional intelligence, and cultural sensitivity.&rdquo;
                      </p>
                    </div>
                  </BeamBorder>
                </div>

                {/* Four Houses & Core Values Bento */}
                <div className="bg-white rounded-3xl p-8 sm:p-10">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                        Core Values &amp; House Spirit
                      </h3>
                      <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] mt-1">
                        Four houses. One shared purpose.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-amber-400" title="Yellow House" />
                      <span className="w-3 h-3 rounded-full bg-rose-500" title="Red House" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500" title="Green House" />
                      <span className="w-3 h-3 rounded-full bg-blue-500" title="Blue House" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    {CORE_VALUES.map((val, idx) => (
                      <BeamBorder key={val.title} borderRadius={16} colorVariant="ocean" theme="light" beamWidth={1.5}>
                        <div className="bg-[#f5f5f7] rounded-2xl p-6 h-full">
                          <span className="text-xs font-semibold text-[#6e6e73]">0{idx + 1}</span>
                          <h4 className="text-lg font-semibold text-[#1d1d1f] mt-2">{val.title}</h4>
                          <p className="mt-2 text-sm text-[#6e6e73] leading-relaxed">
                            {val.description}
                          </p>
                        </div>
                      </BeamBorder>
                    ))}
                  </div>
                </div>

                {/* Innovative Interactive Milestones & Journey */}
                <div id="journey" className="bg-white rounded-3xl p-8 sm:p-12 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                        Interactive Timeline
                      </h3>
                      <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] mt-1">
                        Our Journey
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                      Chapter 0{activeMilestone + 1} of 0{MILESTONES.length}
                    </span>
                  </div>

                  {/* Horizontal Node Stepper */}
                  <div className="relative mb-10">
                    <div className="absolute top-4 left-0 right-0 h-0.5 bg-[#f5f5f7]" />
                    <div
                      className="absolute top-4 left-0 h-0.5 bg-[#0071e3] transition-all duration-500"
                      style={{
                        width: `${(activeMilestone / (MILESTONES.length - 1)) * 100}%`,
                      }}
                    />
                    <div className="relative flex justify-between">
                      {MILESTONES.map((m, idx) => {
                        const isActive = idx === activeMilestone;
                        const isPast = idx < activeMilestone;
                        return (
                          <button
                            key={m.year}
                            type="button"
                            onClick={() => setActiveMilestone(idx)}
                            className="group flex flex-col items-center gap-2.5 focus:outline-none"
                          >
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all duration-300 ${
                                isActive
                                  ? 'bg-[#0071e3] border-[#0071e3] text-white scale-110 shadow-md shadow-blue-500/25'
                                  : isPast
                                    ? 'bg-[#0071e3] border-[#0071e3] text-white'
                                    : 'bg-white border-black/15 text-[#6e6e73] group-hover:border-[#0071e3]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span
                              className={`text-[11px] sm:text-xs font-medium whitespace-nowrap transition ${
                                isActive ? 'text-[#1d1d1f] font-semibold' : 'text-[#6e6e73]'
                              }`}
                            >
                              {m.year}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Spotlight Card with Watermark Year */}
                  <div className="relative bg-[#f5f5f7] rounded-3xl p-8 sm:p-10 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -right-4 -bottom-6 text-[90px] sm:text-[140px] font-bold tracking-tighter text-black/[0.04] leading-none"
                    >
                      {MILESTONES[activeMilestone].year.split(' ')[0]}
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                      <div className="max-w-xl">
                        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6e6e73] bg-white px-3 py-1 rounded-full">
                          {MILESTONES[activeMilestone].year}
                        </span>
                        <h4 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] mt-4">
                          {MILESTONES[activeMilestone].title}
                        </h4>
                        <p className="text-sm sm:text-base text-[#6e6e73] mt-3 leading-relaxed">
                          {MILESTONES[activeMilestone].description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveMilestone((prev) => Math.max(0, prev - 1))}
                          disabled={activeMilestone === 0}
                          aria-label="Previous milestone"
                          className="w-10 h-10 rounded-full bg-white text-[#1d1d1f] flex items-center justify-center border border-black/5 disabled:opacity-30 hover:scale-105 transition"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveMilestone((prev) =>
                              prev === MILESTONES.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#0071e3] text-white text-xs font-medium hover:bg-[#0077ed] transition"
                        >
                          {activeMilestone === MILESTONES.length - 1 ? 'Restart' : 'Next Chapter'}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : page === 'admission-process' ? (
          /* Dedicated Admission Process Page */
          <div id="admission-process" className="bg-white">
            {/* Full-Screen Campus Panorama Hero (Admission Process) */}
            <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white px-6 py-20 text-center">
              <img src="/campus-panorama.jpg" alt="New Little Flower EM School Campus" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/30" />
              <div className="relative z-10 max-w-3xl mx-auto">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-100 mb-3">
                  Admissions Open • Nursery to Class XII
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] max-w-3xl mx-auto">
                  A simple, transparent path to joining us.
                </h1>
                <p className="mt-4 text-sm sm:text-lg text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
                  Follow our four-step admission process to enroll your child at New Little Flower
                  EM School, Wyra.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3 text-xs font-medium">
                  <span className="bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                    CBSE Affiliation 3630271
                  </span>
                  <span className="bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                    Co-Educational English Medium
                  </span>
                  <span className="bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                    Transparent Merit-Based Entry
                  </span>
                </div>
              </div>
            </section>

            {/* Grade & Eligibility Guide */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    stage: 'Nursery – UKG',
                    age: '3+ to 5+ Years',
                    note: 'Informal interaction, no written test.',
                  },
                  {
                    stage: 'Primary (I – V)',
                    age: '6+ to 10+ Years',
                    note: 'Baseline assessment in English & Maths.',
                  },
                  {
                    stage: 'Middle (VI – VIII)',
                    age: '11+ to 13+ Years',
                    note: 'Assessment + previous academic record.',
                  },
                  {
                    stage: 'Secondary (IX – XII)',
                    age: '14+ to 17+ Years',
                    note: 'CBSE transfer & stream counselling.',
                  },
                ].map((tier) => (
                  <div
                    key={tier.stage}
                    className="bg-[#f5f5f7] border border-blue-500/10 rounded-3xl p-6"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0071e3]">
                      {tier.age}
                    </div>
                    <h2 className="text-lg font-semibold text-[#1d1d1f] mt-1">{tier.stage}</h2>
                    <p className="text-xs text-[#6e6e73] mt-2 leading-relaxed">{tier.note}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive 4-Step Admission Stepper */}
            <section className="py-12 bg-[#f5f5f7]">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
                <div className="bg-white rounded-3xl p-8 sm:p-12 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                      <h2 className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                        Step-by-Step Guide
                      </h2>
                      <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] mt-1">
                        Admission Process
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
                      {ADMISSION_STEPS[activeAdmissionStep].subtitle}
                    </span>
                  </div>

                  {/* Horizontal 4-Step Track */}
                  <div className="relative mb-10">
                    <div className="absolute top-4 left-0 right-0 h-0.5 bg-[#f5f5f7]" />
                    <div
                      className="absolute top-4 left-0 h-0.5 bg-[#1d1d1f] transition-all duration-500"
                      style={{
                        width: `${(activeAdmissionStep / (ADMISSION_STEPS.length - 1)) * 100}%`,
                      }}
                    />
                    <div className="relative flex justify-between">
                      {ADMISSION_STEPS.map((s, idx) => {
                        const isActive = idx === activeAdmissionStep;
                        const isPast = idx < activeAdmissionStep;
                        return (
                          <button
                            key={s.step}
                            type="button"
                            onClick={() => setActiveAdmissionStep(idx)}
                            className="group flex flex-col items-center gap-2.5 focus:outline-none"
                          >
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all duration-300 ${
                                isActive
                                  ? 'bg-[#0071e3] border-[#0071e3] text-white scale-110 shadow-md shadow-blue-500/25'
                                  : isPast
                                    ? 'bg-[#0071e3] border-[#0071e3] text-white'
                                    : 'bg-white border-black/15 text-[#6e6e73] group-hover:border-[#0071e3]'
                              }`}
                            >
                              {s.step}
                            </span>
                            <span
                              className={`text-[11px] sm:text-xs font-medium whitespace-nowrap transition ${
                                isActive ? 'text-[#1d1d1f] font-semibold' : 'text-[#6e6e73]'
                              }`}
                            >
                              {s.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Step Spotlight */}
                  <div className="relative bg-[#f5f5f7] rounded-3xl p-8 sm:p-10 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -right-4 -bottom-6 text-[100px] sm:text-[140px] font-bold tracking-tighter text-black/[0.04] leading-none"
                    >
                      {ADMISSION_STEPS[activeAdmissionStep].step}
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                      <div className="max-w-xl">
                        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6e6e73] bg-white px-3 py-1 rounded-full">
                          {ADMISSION_STEPS[activeAdmissionStep].subtitle}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] mt-4">
                          {ADMISSION_STEPS[activeAdmissionStep].title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#6e6e73] mt-3 leading-relaxed">
                          {ADMISSION_STEPS[activeAdmissionStep].description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveAdmissionStep((prev) => Math.max(0, prev - 1))}
                          disabled={activeAdmissionStep === 0}
                          aria-label="Previous step"
                          className="w-10 h-10 rounded-full bg-white text-[#1d1d1f] flex items-center justify-center border border-black/5 disabled:opacity-30 hover:scale-105 transition"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveAdmissionStep((prev) =>
                              prev === ADMISSION_STEPS.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#0071e3] text-white text-xs font-medium hover:bg-[#0077ed] transition"
                        >
                          {activeAdmissionStep === ADMISSION_STEPS.length - 1
                            ? 'Restart'
                            : 'Next Step'}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Document Checklist + Online Inquiry */}
                <div className="grid lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5 bg-white rounded-3xl p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                          Preparation
                        </h3>
                        <p className="text-xl font-semibold text-[#1d1d1f] mt-1">
                          Document Checklist
                        </p>
                      </div>
                      <span className="text-xs font-semibold bg-[#f5f5f7] text-[#1d1d1f] px-3 py-1 rounded-full tabular-nums">
                        {checkedDocs.length} / {REQUIRED_DOCS.length} ready
                      </span>
                    </div>
                    <div className="space-y-3">
                      {REQUIRED_DOCS.map((doc) => {
                        const checked = checkedDocs.includes(doc);
                        return (
                          <button
                            key={doc}
                            type="button"
                            onClick={() => toggleDoc(doc)}
                            className={`w-full text-left flex items-center gap-3 p-3.5 rounded-2xl border transition ${
                              checked
                                ? 'bg-[#f5f5f7] border-[#1d1d1f]/20 text-[#1d1d1f]'
                                : 'bg-white border-black/5 text-[#6e6e73] hover:border-black/15'
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 transition ${
                                checked
                                  ? 'bg-[#0071e3] text-white'
                                  : 'border border-black/20 text-transparent'
                              }`}
                            >
                              ✓
                            </span>
                            <span className="text-sm font-medium">{doc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-3xl p-8">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6e73]">
                      Start Your Application
                    </h3>
                    <p className="text-xl font-semibold text-[#1d1d1f] mt-1 mb-6">
                      Admission Inquiry
                    </p>

                    {admissionSubmitted ? (
                      <div className="bg-[#f5f5f7] rounded-2xl p-8 text-center">
                        <p className="text-lg font-semibold text-[#1d1d1f]">Inquiry Submitted</p>
                        <p className="text-sm text-[#6e6e73] mt-2">
                          Thank you, {admissionForm.parentName || 'Parent'}. Our admissions office
                          will reach out to {admissionForm.phone} shortly.
                        </p>
                        <button
                          type="button"
                          onClick={() => setAdmissionSubmitted(false)}
                          className="mt-5 text-xs font-semibold text-[#0066cc] hover:underline"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setAdmissionSubmitted(true);
                        }}
                        className="space-y-4"
                      >
                        <div className="grid sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Student Name *"
                            value={admissionForm.studentName}
                            onChange={(e) =>
                              setAdmissionForm({ ...admissionForm, studentName: e.target.value })
                            }
                            className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#1d1d1f]"
                          />
                          <select
                            value={admissionForm.grade}
                            onChange={(e) =>
                              setAdmissionForm({ ...admissionForm, grade: e.target.value })
                            }
                            className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#1d1d1f]"
                          >
                            <option>Nursery / Kindergarten</option>
                            <option>Primary (Class I – V)</option>
                            <option>Middle (Class VI – VIII)</option>
                            <option>Secondary (Class IX – X)</option>
                            <option>Senior Secondary (Class XI – XII)</option>
                          </select>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            required
                            placeholder="Parent / Guardian Name *"
                            value={admissionForm.parentName}
                            onChange={(e) =>
                              setAdmissionForm({ ...admissionForm, parentName: e.target.value })
                            }
                            className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#1d1d1f]"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Phone Number *"
                            value={admissionForm.phone}
                            onChange={(e) =>
                              setAdmissionForm({ ...admissionForm, phone: e.target.value })
                            }
                            className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#1d1d1f]"
                          />
                        </div>
                        <input
                          type="email"
                          placeholder="Email Address (Optional)"
                          value={admissionForm.email}
                          onChange={(e) =>
                            setAdmissionForm({ ...admissionForm, email: e.target.value })
                          }
                          className="w-full rounded-2xl bg-[#f5f5f7] px-4 py-3 text-sm text-[#1d1d1f] placeholder:text-[#6e6e73] focus:outline-none focus:ring-2 focus:ring-[#1d1d1f]"
                        />
                        <button
                          type="submit"
                          className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-medium py-3.5 rounded-full transition shadow-sm"
                        >
                          Request Admission Callback
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Admissions FAQ Accordion */}
                <div className="bg-white rounded-3xl p-8 sm:p-10">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                    Common Questions
                  </h3>
                  <p className="text-2xl font-semibold tracking-tight text-[#1d1d1f] mt-1 mb-6">
                    Admissions FAQ
                  </p>
                  <div className="divide-y divide-black/5">
                    {ADMISSION_FAQS.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                            className="w-full flex items-center justify-between gap-4 text-left"
                          >
                            <span className="text-base font-medium text-[#1d1d1f]">{faq.q}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#0071e3] shrink-0 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <p className="mt-2.5 text-sm text-[#6e6e73] leading-relaxed pr-8">
                              {faq.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : page === 'fee-structure' ? (
          /* Dedicated Fee Structure Page (from fee.php) */
          <div id="fee-structure" className="bg-white">
            {/* Full-Screen Campus Panorama Hero (Fee Structure) */}
            <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white px-6 py-20 text-center">
              <img src="/campus-panorama.jpg" alt="New Little Flower EM School Campus" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/30" />
              <div className="relative z-10 max-w-3xl mx-auto">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/80 mb-3">
                  Academic Year Fee Overview • INR (₹)
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] max-w-3xl mx-auto">
                  Transparent &amp; affordable fee structure.
                </h1>
                <p className="mt-4 text-sm sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
                  One-time Admission Fee for all classes is{' '}
                  <strong className="text-white">₹200</strong>. Explore annual tuition by grade
                  below.
                </p>
              </div>
            </section>

            {/* Fee Structure Table */}
            <section className="py-12 bg-[#f5f5f7]">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
                <div className="bg-white rounded-3xl overflow-hidden border border-black/5 shadow-xs">
                  <div className="px-6 sm:px-8 py-6 border-b border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                        Fee Schedule
                      </span>
                      <h2 className="text-xl sm:text-2xl font-semibold text-[#1d1d1f] mt-1">
                        Annual Tuition &amp; Admission Fee
                      </h2>
                    </div>
                    <span className="text-xs text-[#6e6e73]">All amounts in INR (₹)</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#f5f5f7]/70 text-xs font-semibold uppercase tracking-wider text-[#6e6e73] border-b border-black/5">
                          <th className="py-4 px-6">Grade Tier</th>
                          <th className="py-4 px-6">Classes</th>
                          <th className="py-4 px-6">Admission Fee</th>
                          <th className="py-4 px-6">Annual Tuition</th>
                          <th className="py-4 px-6 text-right">First-Year Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5 text-sm">
                        {FEE_TIERS.map((item) => (
                          <tr
                            key={item.tier}
                            className="hover:bg-blue-50/40 transition-colors"
                          >
                            <td className="py-5 px-6 font-semibold text-[#1d1d1f]">
                              {item.tier}
                            </td>
                            <td className="py-5 px-6 text-[#6e6e73]">{item.classes}</td>
                            <td className="py-5 px-6 text-[#1d1d1f]">₹200</td>
                            <td className="py-5 px-6 font-semibold text-[#0071e3]">
                              {item.display}
                            </td>
                            <td className="py-5 px-6 text-right font-semibold text-[#1d1d1f]">
                              {item.tuition !== null
                                ? `₹${(item.tuition + 200).toLocaleString('en-IN')}`
                                : 'Contact Office'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="px-6 sm:px-8 py-5 bg-[#f5f5f7]/50 border-t border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#6e6e73]">
                      *Senior Secondary base fee listed; please verify stream-specific variations
                      with the school office.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo('admission-process')}
                      className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition shadow-xs whitespace-nowrap self-start sm:self-auto"
                    >
                      Proceed to Admission
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : page === 'academics' ? (
          /* Unified Academics Page (from curriculum.php) */
          <div id="academics" className="bg-white">
            {/* Full-Screen Campus Activities Hero (Academics) */}
            <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white px-6 py-20 text-center">
              <img src="/campus-activities.jpg" alt="Activity-Based Learning" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/30" />
              <div className="relative z-10 max-w-3xl mx-auto">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/80 mb-3">
                  CBSE Curriculum • Nursery to Class XII
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] max-w-3xl mx-auto">
                  Holistic education built for curious minds.
                </h1>
                <p className="mt-4 text-sm sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
                  Structured CBSE academics complemented by smart classrooms, remedial support,
                  co-curricular clubs, and value-based learning.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a
                    href="https://newlittleflowersschools.com/curriculum.php"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white text-[#0f172a] hover:bg-slate-100 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
                  >
                    Download Syllabus &amp; Planner
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </section>

            {/* Interactive Stage Explorer & Teaching Pillars */}
            <section className="py-12 bg-[#f5f5f7]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
                {/* Interactive Stage Explorer */}
                <div className="bg-white rounded-3xl p-8 sm:p-10">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                        Curriculum by Stage
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1d1d1f] mt-1">
                        Explore Each Learning Stage
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {ACADEMIC_STAGES.map((st, idx) => (
                        <button
                          key={st.stage}
                          type="button"
                          onClick={() => setActiveStage(idx)}
                          className={`text-xs font-semibold px-4 py-2 rounded-full transition ${
                            activeStage === idx
                              ? 'bg-[#0071e3] text-white shadow-xs'
                              : 'bg-[#f5f5f7] text-[#6e6e73] hover:text-[#1d1d1f]'
                          }`}
                        >
                          {st.stage}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#f5f5f7] rounded-2xl p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-5">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                        {ACADEMIC_STAGES[activeStage].grades}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] mt-1">
                        {ACADEMIC_STAGES[activeStage].stage}
                      </h3>
                      <p className="text-sm text-[#6e6e73] mt-2">
                        Focus: {ACADEMIC_STAGES[activeStage].focus}
                      </p>
                    </div>
                    <div className="md:col-span-7 space-y-3">
                      {ACADEMIC_STAGES[activeStage].highlights.map((h) => (
                        <div
                          key={h}
                          className="bg-white rounded-xl px-4 py-3 text-sm font-medium text-[#1d1d1f] flex items-center gap-3"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#0071e3] shrink-0" />
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Teaching Approach Switcher */}
                <div className="bg-white rounded-3xl p-8 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      Teaching Approach
                    </span>
                    <h2 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] mb-4">
                      Four Pillars of Learning
                    </h2>
                    <div className="space-y-2 pt-2">
                      {TEACHING_PILLARS.map((p, idx) => (
                        <button
                          key={p.title}
                          type="button"
                          onClick={() => setActivePillar(idx)}
                          className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium transition flex items-center justify-between ${
                            activePillar === idx
                              ? 'bg-[#0071e3] text-white'
                              : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                          }`}
                        >
                          <span>{p.title}</span>
                          <ChevronRight className="w-4 h-4 opacity-70" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#f5f5f7] rounded-3xl p-8 sm:p-10">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      Pillar 0{activePillar + 1}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#1d1d1f] mt-2">
                      {TEACHING_PILLARS[activePillar].title}
                    </h3>
                    <p className="text-base font-medium text-[#1d1d1f] mt-3">
                      {TEACHING_PILLARS[activePillar].summary}
                    </p>
                    <p className="text-sm text-[#6e6e73] mt-3 leading-relaxed">
                      {TEACHING_PILLARS[activePillar].detail}
                    </p>
                  </div>
                </div>

                {/* Co-Curricular & Value-Based Learning */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-3xl p-8 sm:p-10">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      Beyond Textbooks
                    </span>
                    <h3 className="text-2xl font-semibold text-[#1d1d1f] mt-2">
                      Co-Curricular Activities
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#6e6e73] leading-relaxed">
                      Integration of art, music, dance, indoor &amp; outdoor sports, and student
                      clubs focused on creativity, teamwork, and leadership—alongside IIT Foundation
                      and Olympiad tracks.
                    </p>
                  </div>
                  <div className="bg-white rounded-3xl p-8 sm:p-10">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      Character &amp; Ethics
                    </span>
                    <h3 className="text-2xl font-semibold text-[#1d1d1f] mt-2">
                      Value-Based Learning
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#6e6e73] leading-relaxed">
                      Incorporation of moral education, community service, and essential life
                      skills into day-to-day learning, supported by wellness counselling and
                      remedial guidance.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : page === 'mandatory-disclosure' ? (
          /* Dedicated Mandatory Public Disclosure Page */
          <div id="mandatory-disclosure" className="bg-white">
            <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc] mb-3">
                CBSE Appendix IX • Affiliation No. 3630271 • School Code 57789
              </p>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#0f172a]">
                Mandatory Public Disclosure
              </h1>
              <p className="mt-4 text-sm sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Complete institutional transparency, statutory certificates, academic results, and
                infrastructure records for New Little Flower EM School.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo('saras')}
                  className="bg-[#0066cc] text-white hover:bg-[#0052a3] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
                >
                  View SARAS 7.0 Report
                </button>
              </div>
            </section>

            <section className="py-12 bg-[#f5f5f7]">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
                {/* A. General Information */}
                <div className="bg-white rounded-3xl overflow-hidden border border-black/5">
                  <div className="px-6 sm:px-8 py-5 border-b border-black/5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                      Section A
                    </span>
                    <h2 className="text-xl font-semibold text-[#1d1d1f] mt-1">
                      General Information
                    </h2>
                  </div>
                  <div className="divide-y divide-black/5 text-sm">
                    {[
                      ['Name of the School', 'New Little Flower EM School'],
                      ['Affiliation Number', '3630271'],
                      ['School Code', '57789'],
                      [
                        'Complete Address',
                        '7-427/C, Lions Vidya Nagar, Wyra, Khammam, Telangana – 507165',
                      ],
                      ['Principal Name & Qualification', 'Dr. Pothineni Bhumeswara Rao, PhD, B.Ed.'],
                      ['School Email ID', 'newlittleflower1@gmail.com'],
                      ['Contact Details', '+91 82970 99952, +91 88862 22479'],
                    ].map(([label, val]) => (
                      <div
                        key={label}
                        className="px-6 sm:px-8 py-4 grid sm:grid-cols-12 gap-2 items-center"
                      >
                        <div className="sm:col-span-5 font-medium text-[#6e6e73]">{label}</div>
                        <div className="sm:col-span-7 font-semibold text-[#1d1d1f]">{val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* B. Documents and Information (22 Official PDFs) */}
                <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80">
                  <div className="px-6 sm:px-8 py-5 border-b border-slate-200/70">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                      Section B
                    </span>
                    <h2 className="text-xl font-semibold text-[#0f172a] mt-1">
                      Documents &amp; Information
                    </h2>
                  </div>
                  <div className="divide-y divide-slate-100 text-sm">
                    {[
                      ['1', 'COPIES OF AFFILIATION', 'https://newlittleflowersschools.com/assets/pdf/1-10-16-CBSE-Permission-Letter.pdf'],
                      ['2', 'COMPANY REGISTRATION CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/2-Socity-Rg.No-99-2013.pdf'],
                      ['3', 'NO OBJECTION CERTIFICATE (NOC)', 'https://newlittleflowersschools.com/assets/pdf/3-I-to-X-NOC-converted.pdf'],
                      ['4', 'RECOGNITION CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/CBSE-Permission-Letter.pdf'],
                      ['5', 'BUILDING SAFETY CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/05-Building%20Safety.pdf'],
                      ['6', 'FIRE SAFETY CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/B6%20-%20FIRE%20NOC.pdf'],
                      ['7', 'AFFILIATION CERTIFICATION', 'https://newlittleflowersschools.com/assets/pdf/07-CBSE-Permission-Letter.pdf'],
                      ['8', 'VALID WATER, HEALTH AND SANITATION CERTIFICATES', 'https://newlittleflowersschools.com/assets/pdf/Sanitary.pdf'],
                      ['9', 'TRANSFER CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/4-Tc-Sample.pdf'],
                      ['10', 'AFFILIATION STATUS', 'https://newlittleflowersschools.com/assets/pdf/1-10-16-CBSE-Permission-Letter.pdf'],
                      ['11', 'DETAILS OF CURRICULUM', 'https://newlittleflowersschools.com/assets/pdf/B11%20-%20CURRICULAM.pdf'],
                      ['12', 'LIST OF BOOKS PRESCRIBED IN VARIOUS CLASSES', 'https://newlittleflowersschools.com/assets/pdf/B.%2012-List%20of%20Books.pdf'],
                      ['13', 'CLASS STRENGTH', 'https://newlittleflowersschools.com/assets/pdf/B.%2013-Strength%20Particulars.pdf'],
                      ['14', 'CIRCULAR BOOK', 'https://newlittleflowersschools.com/assets/pdf/B.%2014-Circulars.pdf'],
                      ['15', 'CERTIFICATE OF LAND', 'https://newlittleflowersschools.com/assets/pdf/15-Land%20Certificate.pdf'],
                      ['16', 'AFFILIATION PERIOD', 'https://newlittleflowersschools.com/assets/pdf/1-10-16-CBSE-Permission-Letter.pdf'],
                      ['17', 'ANNUAL REPORT', 'https://newlittleflowersschools.com/assets/pdf/ANNUAL%20REPORT%202024%20-%2025.pdf'],
                      ['18', 'INFRASTRUCTURE DETAILS IN OASIS', 'https://newlittleflowersschools.com/assets/pdf/15-Infrastructure-Details.pdf'],
                      ['19', 'SECTION LIST', 'https://newlittleflowersschools.com/assets/pdf/B.%2019-Sections.pdf'],
                      ['20', 'DETAILS OF TEACHERS', 'https://newlittleflowersschools.com/assets/pdf/B.%2020-Teachers%20List.pdf'],
                      ['21', 'DRINKING & SANITARY CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/8%20&%2021-%20Drinking%20water%20&%20Sanitary.pdf'],
                      ['22', 'SELF CERTIFICATE', 'https://newlittleflowersschools.com/assets/pdf/22-Self-Certificate.pdf'],
                    ].map(([sno, title, url]) => (
                      <div
                        key={sno}
                        className="px-6 sm:px-8 py-3.5 flex items-center justify-between gap-4 hover:bg-blue-50/40 transition"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold text-[#0066cc] w-6 shrink-0">
                            {sno.padStart(2, '0')}
                          </span>
                          <span className="font-medium text-[#0f172a]">{title}</span>
                        </div>
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] hover:underline shrink-0"
                        >
                          View
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* C: Result and Academics */}
                <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80">
                  <div className="px-6 sm:px-8 py-5 border-b border-slate-200/70">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                      Section C
                    </span>
                    <h2 className="text-xl font-semibold text-[#0f172a] mt-1">
                      Result &amp; Academics
                    </h2>
                  </div>
                  <div className="divide-y divide-slate-100 text-sm">
                    {[
                      ['1', 'FEE STRUCTURE OF THE SCHOOL', 'https://newlittleflowersschools.com/assets/pdf/C1%20-%20FEE%20STRUCTURE.pdf'],
                      ['2', 'ACADEMIC CALENDAR', 'https://newlittleflowersschools.com/assets/pdf/C2%20-%20ACADAMIC%20CALENDER.pdf'],
                      ['3', 'LIST OF SCHOOL MANAGEMENT COMMITTEE (SMC)', 'https://newlittleflowersschools.com/assets/pdf/SMC.pdf'],
                      ['4', 'LIST OF PARENTS TEACHERS ASSOCIATION (PTA) MEMBERS', 'https://newlittleflowersschools.com/assets/pdf/C4%20-%20PTA.pdf'],
                      ['5', 'RESULT OF THE BOARD EXAMINATION', 'https://newlittleflowersschools.com/assets/pdf/C5%20-%20BOARD%20RESULT.pdf'],
                    ].map(([sno, title, url]) => (
                      <div
                        key={sno}
                        className="px-6 sm:px-8 py-3.5 flex items-center justify-between gap-4 hover:bg-blue-50/40 transition"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold text-[#0066cc] w-6 shrink-0">
                            0{sno}
                          </span>
                          <span className="font-medium text-[#0f172a]">{title}</span>
                        </div>
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] hover:underline shrink-0"
                        >
                          View
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Result Class X & Class XII Tables */}
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80">
                    <div className="px-6 py-5 border-b border-slate-200/70">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                        Board Results
                      </span>
                      <h3 className="text-lg font-semibold text-[#0f172a] mt-1">Result Class: X</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#f8fafc] text-[#475569] uppercase border-b border-slate-200/70">
                            <th className="py-3 px-4">Year</th>
                            <th className="py-3 px-4">Reg.</th>
                            <th className="py-3 px-4">Passed</th>
                            <th className="py-3 px-4">Pass %</th>
                            <th className="py-3 px-4">Remarks</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            ['2021-2022', '50', '50', '100%', 'All Passed'],
                            ['2022-2023', '94', '94', '100%', 'All Passed'],
                            ['2023-2024', '155', '155', '100%', 'All Passed'],
                            ['2024-2025', '172', '172', '100%', 'All Passed'],
                            ['2025-2026', '201', '201', '100%', 'All Passed'],
                          ].map(([yr, reg, pass, pct, rem]) => (
                            <tr key={yr} className="hover:bg-blue-50/30">
                              <td className="py-3 px-4 font-semibold text-[#0f172a]">{yr}</td>
                              <td className="py-3 px-4 text-[#475569]">{reg}</td>
                              <td className="py-3 px-4 text-[#475569]">{pass}</td>
                              <td className="py-3 px-4 font-semibold text-[#0066cc]">{pct}</td>
                              <td className="py-3 px-4 text-[#475569]">{rem}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80">
                    <div className="px-6 py-5 border-b border-slate-200/70">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                        Board Results
                      </span>
                      <h3 className="text-lg font-semibold text-[#0f172a] mt-1">Result Class: XII</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#f8fafc] text-[#475569] uppercase border-b border-slate-200/70">
                            <th className="py-3 px-4">Year</th>
                            <th className="py-3 px-4">Reg.</th>
                            <th className="py-3 px-4">Passed</th>
                            <th className="py-3 px-4">Pass %</th>
                            <th className="py-3 px-4">Remarks</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            ['2023-24', '65', '65', '100%', 'ALL PASSED'],
                            ['2024-25', '48', '48', '100%', 'ALL PASSED'],
                            ['2025-26', '159', '124', '77%', '—'],
                          ].map(([yr, reg, pass, pct, rem]) => (
                            <tr key={yr} className="hover:bg-blue-50/30">
                              <td className="py-3 px-4 font-semibold text-[#0f172a]">{yr}</td>
                              <td className="py-3 px-4 text-[#475569]">{reg}</td>
                              <td className="py-3 px-4 text-[#475569]">{pass}</td>
                              <td className="py-3 px-4 font-semibold text-[#0066cc]">{pct}</td>
                              <td className="py-3 px-4 text-[#475569]">{rem}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* D: Staff (Teaching) */}
                <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80">
                  <div className="px-6 sm:px-8 py-5 border-b border-slate-200/70">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                      Section D
                    </span>
                    <h2 className="text-xl font-semibold text-[#0f172a] mt-1">
                      Staff (Teaching)
                    </h2>
                  </div>
                  <div className="divide-y divide-slate-100 text-sm">
                    {[
                      ['PRINCIPAL', '01'],
                      ['TOTAL NO. OF TEACHERS', '56 (PGT: 28, TGT: 19, PRT: 08)'],
                      ['TEACHERS SECTION RATIO', '1:1.5'],
                      [
                        'DETAILS OF SPECIAL EDUCATOR',
                        'Yalamanchili Pullarao, M.Sc, B.Ed (D.O.B: 05.03.1960), Wyra, Khammam, Telangana',
                      ],
                      [
                        'DETAILS OF COUNSELLOR AND WELLNESS TEACHER',
                        'DODDA LAVANYA — WELLNESS TEACHER — M.SC',
                      ],
                    ].map(([label, val]) => (
                      <div
                        key={label}
                        className="px-6 sm:px-8 py-4 grid sm:grid-cols-12 gap-2 items-center"
                      >
                        <div className="sm:col-span-5 font-medium text-[#475569]">{label}</div>
                        <div className="sm:col-span-7 font-semibold text-[#0f172a]">{val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* E: School Infrastructure */}
                <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80">
                  <div className="px-6 sm:px-8 py-5 border-b border-slate-200/70">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                      Section E
                    </span>
                    <h2 className="text-xl font-semibold text-[#0f172a] mt-1">
                      School Infrastructure
                    </h2>
                  </div>
                  <div className="divide-y divide-slate-100 text-sm">
                    {[
                      ['TOTAL CAMPUS AREA OF THE SCHOOL (IN SQUARE MTR)', '10319'],
                      ['NO. AND SIZE OF THE CLASS ROOMS (IN SQ MTR)', '30 — 1453'],
                      ['NO. AND SIZE OF LABORATORIES INCLUDING COMPUTER LABS (IN SQ MTR)', '5 — 242.15'],
                      ['INTERNET FACILITY (Y/N)', 'Yes'],
                      ['NO. OF GIRLS TOILETS', '12'],
                      ['NO. OF BOYS TOILETS', '12'],
                    ].map(([label, val]) => (
                      <div
                        key={label}
                        className="px-6 sm:px-8 py-4 grid sm:grid-cols-12 gap-2 items-center"
                      >
                        <div className="sm:col-span-6 font-medium text-[#475569]">{label}</div>
                        <div className="sm:col-span-6 font-semibold text-[#0f172a]">{val}</div>
                      </div>
                    ))}
                    <div className="px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
                      <span className="font-medium text-[#475569]">
                        YOUTUBE VIDEO OF SCHOOL INFRASTRUCTURE INSPECTION
                      </span>
                      <a
                        href="https://www.youtube.com/watch?v=4MCm1aARA1c"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066cc] hover:underline shrink-0"
                      >
                        Watch Video
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : page === 'saras' ? (
          /* Dedicated SARAS 7.0 Page */
          <div id="saras" className="bg-white">
            <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc] mb-3">
                CBSE SARAS 7.0 • Affiliation No. 3630271
              </p>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#0f172a]">
                SARAS 7.0 Mandatory Disclosure
              </h1>
              <p className="mt-4 text-sm sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Official School Affiliation Re-Engineered Automation System (SARAS 7.0)
                disclosure document for New Little Flower EM School.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href="https://newlittleflowersschools.com/assets/pdf/Mandatory-Disclosure-Details%20_%20SARAS%207.0.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#0066cc] text-white hover:bg-[#0052a3] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
                >
                  Open / Download SARAS 7.0 PDF
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => navigateTo('mandatory-disclosure')}
                  className="bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition"
                >
                  Back to Disclosure
                </button>
              </div>
            </section>

            <section className="py-12 bg-[#f5f5f7]">
              <div className="max-w-5xl mx-auto px-4 sm:px-6">
                <div className="bg-white rounded-3xl overflow-hidden border border-black/5 shadow-xs">
                  <div className="px-6 sm:px-8 py-4 border-b border-black/5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#1d1d1f]">
                      Mandatory-Disclosure-Details_SARAS_7.0.pdf
                    </span>
                    <a
                      href="https://newlittleflowersschools.com/assets/pdf/Mandatory-Disclosure-Details%20_%20SARAS%207.0.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#0071e3] hover:underline inline-flex items-center gap-1"
                    >
                      Open in New Tab
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <iframe
                    title="SARAS 7.0 Mandatory Disclosure PDF"
                    src="https://newlittleflowersschools.com/assets/pdf/Mandatory-Disclosure-Details%20_%20SARAS%207.0.pdf"
                    className="w-full h-[680px] border-0 bg-[#f5f5f7]"
                  />
                </div>
              </div>
            </section>
          </div>
        ) : page === 'contact' ? (
          /* Dedicated Contact Us Page */
          <div id="contact-us" className="bg-white">
            {/* Minimal Contact Us Header */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc] mb-3">
                New Little Flower EM School • Wyra, Telangana
              </p>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#0f172a]">
                Get in touch with us.
              </h1>
              <p className="mt-4 text-sm sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Have questions about admissions, academics, or campus visits? Our office is here
                to help.
              </p>
            </section>

            {/* 3-Card Contact Info Strip */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
              <div className="grid md:grid-cols-3 gap-5">
                <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                  <div className="bg-[#f5f5f7] border border-blue-500/10 rounded-3xl p-7 h-full">
                    <div className="w-10 h-10 rounded-2xl bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mb-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <h2 className="text-base font-semibold text-[#1d1d1f]">Visit Us</h2>
                    <p className="text-sm text-[#6e6e73] mt-2 leading-relaxed">
                      7-427/C, Lions Vidya Nagar, Wyra, Khammam District, Telangana – 507165
                    </p>
                  </div>
                </BeamBorder>

                <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                  <div className="bg-[#f5f5f7] border border-blue-500/10 rounded-3xl p-7 h-full">
                    <div className="w-10 h-10 rounded-2xl bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mb-4">
                      <Phone className="w-5 h-5" />
                    </div>
                    <h2 className="text-base font-semibold text-[#1d1d1f]">Call Us</h2>
                    <div className="mt-2 space-y-1 text-sm">
                      <a
                        href="tel:+918297099952"
                        className="block text-[#0071e3] font-medium hover:underline"
                      >
                        +91 82970 99952
                      </a>
                      <a
                        href="tel:+918886222479"
                        className="block text-[#0071e3] font-medium hover:underline"
                      >
                        +91 88862 22479
                      </a>
                    </div>
                  </div>
                </BeamBorder>

                <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                  <div className="bg-[#f5f5f7] border border-blue-500/10 rounded-3xl p-7 h-full">
                    <div className="w-10 h-10 rounded-2xl bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mb-4">
                      <Mail className="w-5 h-5" />
                    </div>
                    <h2 className="text-base font-semibold text-[#1d1d1f]">Email Us</h2>
                    <a
                      href="mailto:newlittleflower1@gmail.com"
                      className="block mt-2 text-sm text-[#0071e3] font-medium hover:underline"
                    >
                      newlittleflower1@gmail.com
                    </a>
                    <p className="text-xs text-[#6e6e73] mt-1">Mon – Sat • 8:30 AM – 4:30 PM</p>
                  </div>
                </BeamBorder>
              </div>
            </section>

            {/* Contact Form + Embedded Map */}
            <section className="py-12 bg-[#f5f5f7]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-6">
                <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5} className="lg:col-span-6">
                  <div className="bg-white rounded-3xl p-8 h-full">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
                    Send a Message
                  </span>
                  <h2 className="text-2xl font-semibold text-[#1d1d1f] mt-1 mb-6">
                    We&apos;d love to hear from you.
                  </h2>

                  {contactSubmitted ? (
                    <div className="bg-[#f5f5f7] rounded-2xl p-8 text-center">
                      <p className="text-lg font-semibold text-[#1d1d1f]">Message Sent</p>
                      <p className="text-sm text-[#6e6e73] mt-2">
                        Thank you, {contactForm.name || 'Visitor'}. Our school office will get back
                        to you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactSubmitted(false)}
                        className="mt-5 text-xs font-semibold text-[#0071e3] hover:underline"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setContactSubmitted(true);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0f172a] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className="w-full rounded-2xl bg-[#f8fafc] border border-slate-200 px-4 py-3 text-sm text-[#0f172a] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-info" className="block text-xs font-semibold text-[#0f172a] mb-1.5">
                          Phone Number or Email *
                        </label>
                        <input
                          id="contact-info"
                          type="text"
                          required
                          placeholder="+91 XXXXX XXXXX or email"
                          value={contactForm.contact}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, contact: e.target.value })
                          }
                          className="w-full rounded-2xl bg-[#f8fafc] border border-slate-200 px-4 py-3 text-sm text-[#0f172a] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#0f172a] mb-1.5">
                          Subject
                        </label>
                        <select
                          id="contact-subject"
                          value={contactForm.subject}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, subject: e.target.value })
                          }
                          className="w-full rounded-2xl bg-[#f8fafc] border border-slate-200 px-4 py-3 text-sm text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
                        >
                          <option>General Inquiry</option>
                          <option>Admissions &amp; Campus Visit</option>
                          <option>Fee &amp; Transport</option>
                          <option>Feedback / Support</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0f172a] mb-1.5">
                          Your Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          placeholder="How can we help you?"
                          value={contactForm.message}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, message: e.target.value })
                          }
                          className="w-full rounded-2xl bg-[#f8fafc] border border-slate-200 px-4 py-3 text-sm text-[#0f172a] placeholder:text-[#475569]/70 focus:outline-none focus:ring-2 focus:ring-[#0066cc]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-medium py-3.5 rounded-full transition shadow-sm"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                  </div>
                </BeamBorder>

                <BeamBorder borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5} className="lg:col-span-6">
                  <div className="bg-white rounded-3xl overflow-hidden border border-black/5 flex flex-col h-full">
                  <div className="px-6 py-4 border-b border-black/5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#1d1d1f]">Campus Map</span>
                    <a
                      href="https://share.google/TYYq4VecdGcRihPYA"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#0071e3] hover:underline inline-flex items-center gap-1"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <iframe
                    title="New Little Flower EM School Map"
                    src="https://maps.google.com/maps?q=17.1969376,80.3446152&z=17&output=embed"
                    className="w-full flex-1 min-h-[360px] border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  </div>
                </BeamBorder>
              </div>
            </section>
          </div>
        ) : (
          <>
            {/* Apple-Style Split Hero + Interactive Showcase */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14 pb-14">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#475569]">
                    CBSE Affiliated • ID 3630271
                  </p>
                  <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#0f172a]">
                    Learning that shapes the future.
                  </h1>
                  <p className="text-base text-[#475569] leading-relaxed">
                    Co-educational English-medium education from Nursery to Senior Secondary in
                    Wyra, Telangana.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('admission-process')}
                      className="bg-[#0066cc] text-white hover:bg-[#0052a3] text-sm font-medium px-6 py-3 rounded-full transition shadow-sm"
                    >
                      Apply / Enquire
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('contact')}
                      className="bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a] text-sm font-medium px-6 py-3 rounded-full transition"
                    >
                      Book a Campus Visit
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="relative w-full h-[300px] sm:h-[380px] rounded-3xl overflow-hidden bg-[#f5f5f7]">
                    {SLIDES.map((slide, idx) => (
                      <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                          idx === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {SLIDES.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        className={`relative h-16 sm:h-20 rounded-2xl overflow-hidden border-2 transition ${
                          idx === currentSlide
                            ? 'border-[#1d1d1f] opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Achievements Strip with Animated Counters */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { target: 36, suffix: '+', label: 'Years of Legacy', sub: 'Empowering Since 1990' },
                  { target: 1200, suffix: '+', label: 'Students', sub: 'Nursery to Class XII' },
                  { target: 100, suffix: '%', label: 'CBSE Results', sub: 'Class X & XII Pass Rate' },
                  { target: 60, suffix: '+', label: 'Teaching Faculty', sub: 'PGT, TGT & PRT Staff' },
                ].map((stat) => (
                  <BeamBorder key={stat.label} borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                    <div className="bg-[#f8fafc] border border-slate-200/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full">
                      <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0066cc]">
                        <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                      </div>
                      <div className="mt-3">
                        <div className="text-sm font-semibold text-[#0f172a]">{stat.label}</div>
                        <div className="text-xs text-[#475569] mt-0.5">{stat.sub}</div>
                      </div>
                    </div>
                  </BeamBorder>
                ))}
              </div>
            </section>

            {/* Principal's Welcome */}
        <section id="principal" className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                  Principal&apos;s Welcome
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f172a]">
                  A journey of love, care, and growth.
                </h2>
                <div className="space-y-3 text-base text-[#475569] leading-relaxed pt-2">
                  <p>
                    A warm welcome to{' '}
                    <span className="text-[#0f172a] font-medium">New Little Flower EM School</span>.
                    We nurture independent thinkers through activity-based learning, discipline, and
                    strong values.
                  </p>
                  <p>
                    Our holistic approach blends global education with Indian ethos to prepare
                    students for the future, equipping every child with skills to excel in life.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-base font-semibold text-[#0f172a]">
                      Dr. Pothineni Bhumeswara Rao
                    </p>
                    <p className="text-xs text-[#475569]">Principal • PhD, B.Ed.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('about')}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0066cc] hover:underline"
                  >
                    Read Our Story
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-3xl overflow-hidden bg-[#f8fafc] border border-slate-200/70">
                  <img
                    src="https://www.newlittleflowersschools.com/assets/images/principal.jpeg"
                    alt="Dr. Pothineni Bhumeswara Rao, Principal"
                    loading="lazy"
                    className="w-full h-[360px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

            {/* Academics & Programs Overview */}
            <section className="py-16 bg-[#f8fafc]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                      Academic Excellence
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f172a] mt-1">
                      Programs for Every Stage
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('academics')}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0066cc] hover:underline self-start sm:self-auto"
                  >
                    Explore Curriculum
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {ACADEMIC_STAGES.map((st) => (
                    <BeamBorder key={st.stage} borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                      <div className="bg-white rounded-3xl p-6 border border-slate-200/70 h-full">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#0066cc]">
                          {st.grades}
                        </span>
                        <h3 className="text-lg font-semibold text-[#0f172a] mt-1">{st.stage}</h3>
                        <p className="text-xs text-[#475569] mt-2 leading-relaxed">{st.focus}</p>
                      </div>
                    </BeamBorder>
                  ))}
                </div>
              </div>
            </section>

            {/* Campus Facilities Grid */}
            <section className="py-16 bg-white">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="max-w-2xl mb-10">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                    Campus &amp; Infrastructure
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f172a] mt-1">
                    Spaces Built for Discovery
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {[
                    {
                      icon: Building2,
                      title: '10,319 m² Campus',
                      desc: 'Well-ventilated smart classrooms across a green, secure campus.',
                    },
                    {
                      icon: FlaskConical,
                      title: 'Science & Computer Labs',
                      desc: 'Hands-on laboratories with campus-wide high-speed internet.',
                    },
                    {
                      icon: Trophy,
                      title: 'Sports & Athletics',
                      desc: 'Volleyball, Kho-Kho, Badminton, Throwball, and track events.',
                    },
                    {
                      icon: Music,
                      title: 'Arts & Wellness',
                      desc: 'Music, dance, craft studios, plus student counselling support.',
                    },
                  ].map((fac) => {
                    const Icon = fac.icon;
                    return (
                      <BeamBorder key={fac.title} borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                        <div className="bg-[#f8fafc] rounded-3xl p-6 border border-slate-200/70 h-full">
                          <div className="w-10 h-10 rounded-2xl bg-[#eff6ff] text-[#0066cc] flex items-center justify-center mb-4">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-base font-semibold text-[#0f172a]">{fac.title}</h3>
                          <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{fac.desc}</p>
                        </div>
                      </BeamBorder>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Photo Gallery */}
        <section id="gallery" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <PerspectiveGallery
              title="Photo Gallery"
              description="Celebrating learning, joy, and togetherness. Move your pointer or use arrow keys."
              items={GALLERY_ITEMS}
              className="min-h-[520px] py-6 bg-white text-[#1d1d1f]"
            />
            <div className="text-center mt-2">
              <a
                href="https://www.newlittleflowersschools.com/gallery.php"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] hover:underline"
              >
                View Full Gallery
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

            {/* Events & News */}
            <section className="py-16 bg-white">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                      Campus Life
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f172a] mt-1">
                      Events &amp; Announcements
                    </h2>
                  </div>
                  <a
                    href="https://www.newlittleflowersschools.com/updates.php"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0066cc] hover:underline self-start sm:self-auto"
                  >
                    All Updates
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      date: '05 Dec, 2026',
                      title: 'Art of Parenting Workshop',
                      desc: 'Interactive session with parents and educators on nurturing confident, value-driven learners.',
                    },
                    {
                      date: 'Annual Calendar',
                      title: 'Inter-House Sports & Athletics Meet',
                      desc: 'Four student houses competing in track, volleyball, badminton, and team relays.',
                    },
                    {
                      date: 'Academic Track',
                      title: 'Science & Math Olympiad Showcase',
                      desc: 'Students presenting hands-on STEM models and preparing for National Olympiads.',
                    },
                  ].map((ev) => (
                    <BeamBorder key={ev.title} borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                      <div className="bg-[#f8fafc] rounded-3xl p-7 border border-slate-200/70 flex flex-col justify-between h-full">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0066cc]">
                            <Calendar className="w-3.5 h-3.5" />
                            {ev.date}
                          </div>
                          <h3 className="text-lg font-semibold text-[#0f172a] mt-2">{ev.title}</h3>
                          <p className="text-xs text-[#475569] mt-2 leading-relaxed">{ev.desc}</p>
                        </div>
                      </div>
                    </BeamBorder>
                  ))}
                </div>
              </div>
            </section>

            {/* Parent & Alumni Testimonials */}
            <section className="py-16 bg-[#f8fafc]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                    Community Voices
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f172a] mt-1">
                    Trusted by Parents &amp; Alumni
                  </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      quote:
                        'The teachers give personal attention to every child. My daughter’s confidence in science and speaking has grown tremendously.',
                      author: 'Parent of Class VIII Student',
                      role: 'Wyra, Khammam',
                    },
                    {
                      quote:
                        'A wonderful balance of CBSE academics, discipline, and sports. The smart classrooms make learning engaging every day.',
                      author: 'Parent of Class V Student',
                      role: 'Lions Vidya Nagar',
                    },
                    {
                      quote:
                        'The foundation I received here helped me excel in my board exams and build lifelong values.',
                      author: 'Senior Secondary Alumnus',
                      role: 'Batch of 2023',
                    },
                  ].map((t) => (
                    <BeamBorder key={t.author} borderRadius={24} colorVariant="ocean" theme="light" beamWidth={1.5}>
                      <div className="bg-white rounded-3xl p-7 border border-slate-200/70 flex flex-col justify-between h-full">
                        <p className="text-sm text-[#475569] leading-relaxed">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <div className="text-sm font-semibold text-[#0f172a]">{t.author}</div>
                          <div className="text-xs text-[#475569]">{t.role}</div>
                        </div>
                      </div>
                    </BeamBorder>
                  ))}
                </div>
              </div>
            </section>

            {/* Admissions 4-Step Timeline */}
            <section className="py-16 bg-white">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="bg-[#f8fafc] rounded-3xl p-8 sm:p-12 border border-slate-200/70">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                        Admissions Open
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0f172a] mt-1">
                        Four Steps to Join Us
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('admission-process')}
                      className="bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-medium px-5 py-2.5 rounded-full transition self-start sm:self-auto"
                    >
                      Start Application
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {ADMISSION_STEPS.map((s) => (
                      <BeamBorder key={s.step} borderRadius={16} colorVariant="ocean" theme="light" beamWidth={1.5}>
                        <div className="bg-white rounded-2xl p-6 border border-slate-200/60 h-full">
                          <span className="text-xs font-bold text-[#0066cc]">{s.step}</span>
                          <h3 className="text-base font-semibold text-[#0f172a] mt-2">{s.title}</h3>
                          <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                            {s.description}
                          </p>
                        </div>
                      </BeamBorder>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Minimal Apple-Style Footer */}
      <footer id="contact" className="bg-[#f5f5f7] text-[#6e6e73] border-t border-black/5 pt-14 pb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-black/10">
            <div>
              <h4 className="text-xs font-semibold text-[#1d1d1f] uppercase tracking-wider mb-4">
                Our Location
              </h4>
              <div className="rounded-2xl overflow-hidden h-44 bg-white border border-black/5">
                <iframe
                  title="New Little Flower School Location"
                  src="https://maps.google.com/maps?q=17.1969376,80.3446152&z=17&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#1d1d1f] uppercase tracking-wider mb-4">
                Quick Links
              </h4>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                <li><a href="#home" className="hover:text-[#1d1d1f]">Home</a></li>
                <li><a href="#about" className="hover:text-[#1d1d1f]">About Us</a></li>
                <li><a href="#principal" className="hover:text-[#1d1d1f]">Principal</a></li>
                <li><a href="#updates" className="hover:text-[#1d1d1f]">Updates</a></li>
                <li><a href="#gallery" className="hover:text-[#1d1d1f]">Gallery</a></li>
                <li><a href="#contact" className="hover:text-[#1d1d1f]">Contact</a></li>
              </ul>
              <div className="mt-6 flex items-center gap-3 text-xs">
                <a
                  href="https://www.newlittleflowersschools.com/private_policies.php"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0f172a]"
                >
                  Privacy Policy
                </a>
                <span>•</span>
                <a href="#contact-us" onClick={(e) => { e.preventDefault(); navigateTo('contact'); }} className="hover:text-[#0f172a]">
                  Terms &amp; Conditions
                </a>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.newlittleflowersschools.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#475569] hover:text-[#0066cc] transition"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a
                  href="https://www.newlittleflowersschools.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#475569] hover:text-[#0066cc] transition"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href="https://www.newlittleflowersschools.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#475569] hover:text-[#0066cc] transition"
                >
                  <Video className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#1d1d1f] uppercase tracking-wider mb-4">
                Reach Us
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#1d1d1f] shrink-0 mt-0.5" />
                  <span>7-427/C, Lions Vidya Nagar, Wyra, Khammam, Telangana - 507165</span>
                </li>
                <li>
                  <a href="tel:+918297099952" className="flex items-center gap-2 hover:text-[#1d1d1f]">
                    <Phone className="w-3.5 h-3.5 text-[#1d1d1f] shrink-0" />
                    +91 82970 99952
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:newlittleflower1@gmail.com"
                    className="flex items-center gap-2 hover:text-[#1d1d1f]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#1d1d1f] shrink-0" />
                    newlittleflower1@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <p>© 2026 New Little Flower EM School. All Rights Reserved.</p>
            <p>Empowering Education Since 1990</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
