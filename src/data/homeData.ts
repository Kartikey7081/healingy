import {
  HeroData,


ProcessData,
  TestimonialsData,
  BlogData,
} from "@/types/home";
import  { ConsultationData } from "@/types/consultation";

export const heroData: HeroData = {
  title:
    "Take The First Step Towards A Balanced & Fulfilling Life.",

  description:
    "With a team of highly qualified psychologists, we offer effective therapy tailored to your needs. Trust us to support you every step of the way.",

  buttonText: "Book a Consultation",

  image: "/image/home/hero.png",
};


export const aboutData = {
  eyebrow: "ABOUT HEALINGY",

  title:
    "We Provide Professional, Dedicated, And Experienced Psychological Support",

  description:
    "At Healingy, we understand that every individual has unique emotional and psychological needs. Our experienced psychologists provide professional, compassionate and personalized support to help you navigate life's challenges and build a healthier, more fulfilling life.",

  buttonText: "Learn More About Us",

  image: "/image/home/about.png",
};

export const whyChooseUsData = {
  eyebrow: "WHY CHOOSE US",

  title: "Benefits Of Choosing Healingy",

  description:
    "We are deeply committed to bringing positive, meaningful, and lasting change to your life, empowering you to thrive & achieve your fullest potential.",

  image: "/image/home/why-choose-us.png",

  benefits: [
    {
      title: "Top Psychologists:",
      description:
        "Our team of professionals is highly qualified and experienced in the field of psychology and therapy.",
    },

    {
      title: "Effective Methods:",
      description:
        "We use modern, proven therapeutic methods to help you achieve a balanced and more fulfilling life.",
    },

    {
      title: "Ongoing Support:",
      description:
        "We provide support not only during therapy sessions but also with advice and guidance after each session.",
    },
  ],
};


export const servicesData = {
  eyebrow: "OUR SERVICES",

  title: "Counseling & Therapy Services",

  description:
    "We offer a wide range of services to meet your personal needs.",

  buttonText: "Explore Our Services",

  image: "/image/home/service-item.jpg",
        
  services: [
    {
      id: "individual-counseling",
      title: "Individual Counseling",
      description:
        "Personal psychological support to help you overcome stress, anxiety, and regain confidence.",
    },

    {
      id: "family-therapy",
      title: "Family Therapy",
      description:
        "Improve family relationships, resolve conflicts, and build a healthy living environment.",
    },

    {
      id: "couples-therapy",
      title: "Couples Therapy",
      description:
        "Enhance understanding and affection between couples, helping to strengthen the relationship.",
    },

    {
      id: "group-therapy",
      title: "Group Therapy",
      description:
        "Join others with similar challenges, sharing experiences and support in a guided group setting.",
    },

    {
      id: "child-adolescent-therapy",
      title: "Child & Adolescent Therapy",
      description:
        "Specialized support for children and teens, helping them navigate emotional challenges and build resilience.",
    },

    {
      id: "trauma-counseling",
      title: "Trauma Counseling",
      description:
        "Focused therapy to help you heal from past trauma and regain control over your life.",
    },
  ],
};



export const processData: ProcessData = {
  eyebrow: "HOW WE WORK",

  title: "Counseling & Therapy Process",

  description:
    "Supporting you from consultation to care for a smooth path to mental well-being.",

  steps: [
    {
      id: 1,
      title: "Contact Consultation",
      description:
        "Contact us via phone, email to schedule an initial consultation where we’ll explore your needs.",
    },

    {
      id: 2,
      title: "Customized Plan",
      description:
        "We’ll develop a personalized therapy plan based on your specific needs and goals to ensure the most support.",
    },

    {
      id: 3,
      title: "Therapy Sessions",
      description:
        "Contact us via phone, email to schedule an initial consultation where we’ll explore your needs.",
    },

    {
      id: 4,
      title: "Ongoing Support",
      description:
        "We’ll provide continuous support, regularly review your progress, and adjust the plan as needed to help you.",
    },
  ],
};

export const testimonialsData: TestimonialsData = {
  eyebrow: "CLIENT TESTIMONIALS",

  title: "What Our Clients Are Saying",

  description:
    "Hear firsthand accounts of healing and positive change.",

  testimonials: [
    {
      id: 1,

      name: "John Smith",

      role: "CEO THEMES FLAT",

      image: "/image/home/testimonial-1.png",

      rating: 5,

      quote:
        "We Sincerely Appreciate The Outstanding Support And Guidance Your Team Provided. Special Thanks To Susan And Vaibhav For Their Dedication",
    },

    {
      id: 2,

      name: "Sarah Johnson",

      role: "CLIENT",

      image: "/image/home/testimonial-2.png",

      rating: 5,

      quote:
        "The support and guidance I received helped me understand myself better and make meaningful positive changes in my life.",
    },

    {
      id: 3,

      name: "Emily Wilson",

      role: "CLIENT",

      image: "/image/home/testimonial-3.png",

      rating: 5,

      quote:
        "A warm, professional and supportive experience from the very beginning. I truly appreciate the care and guidance provided.",
    },
  ],

  stats: [
    {
      value: "20 Years",
      label: "Years experiences",
    },

    {
      value: "1.8k",
      label: "Happy customers",
    },

    {
      value: "46",
      label: "Project completed",
    },

    {
      value: "15",
      label: "Awards achievement",
    },
  ],
};
export const blogData: BlogData = {
  eyebrow: "FAVOURITE TOPICS",

  title: "Healingy Blog & Resources",

  description:
    "Your go-to source for mental health insights, tools, and advice.",

  posts: [
    {
      id: "blog-1",

      day: "12",
      month: "SEP",

      category: "THERAPY",

      title: "Mindfulness For Better Mental Health",

      image: "/image/home/blog-1.jpg",

      slug: "mindfulness-for-better-mental-health",
    },

    {
      id: "blog-2",

      day: "14",
      month: "SEP",

      category: "WELLNESS",

      title: "Self-Care for Emotional Well-being",

      image: "/image/home/blog-2.jpg",

      slug: "self-care-for-emotional-well-being",
    },

    {
      id: "blog-3",

      day: "16",
      month: "SEP",

      category: "THERAPY",

      title: "Cognitive Behavioral Therapy for Stress",

      image: "/image/home/blog-3.jpg",

      slug: "cognitive-behavioral-therapy-for-stress",
    },

    {
      id: "blog-4",

      day: "18",
      month: "SEP",

      category: "WELLNESS",

      title: "How Therapy Helps with Trauma",

      image: "/image/home/blog-4.jpg",

      slug: "how-therapy-helps-with-trauma",
    },
  ],
};


export const consultationData: ConsultationData = {
  eyebrow: "BOOK A CONSULTATION",

  title: "Free Consultation - Begin Your Healing Journey",

  description:
    "Connect with a dedicated specialist today and take the first step towards a healthier, more fulfilling life.",

  email: "themesflat@gmail.com",

  phone: "1-333-345-6868",

  address: "101 E 129th St, East Chicago, IN 46312, US",

  services: [
    "Individual Counseling",
    "Family Therapy",
    "Couples Therapy",
    "Group Therapy",
    "Child & Adolescent Therapy",
    "Trauma Counseling",
  ],
};