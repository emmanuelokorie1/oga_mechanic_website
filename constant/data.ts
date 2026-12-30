import { Mail, MapPin, Phone } from "lucide-react";
export const email = "admin@ogamechanic.org";
export const phone = "+234 706 755 6753";
export const phone2 = "+234 706 755 6753";
export const address = "No. 4, Panama Street, Elbe Close, Maitama, Abuja, FCT, Nigeria";

export const socialLinks = [
    { label: "Facebook", href: "https://www.facebook.com/ogamechanicglobal", icon: "Facebook" },
    { label: "Twitter", href: "https://twitter.com/ogamechanicglobal", icon: "Twitter" },
    { label: "Instagram", href: "https://www.instagram.com/ogamechanicglobal", icon: "Instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ogamechanicglobal", icon: "LinkedIn" }
];

export const contactData = [
    {
        icon: Mail,
        title: "Email",
        description: "Our friendly team is here to help.",
        links: [
            { label: email, href: "mailto:" + email }
        ]
    },
    // {
    //     icon: MapPin,
    //     title: "Office",
    //     description: "Come say hello at our office HQ.",
    //     text: address
    // },
    {
        icon: Phone,
        title: "Phone",
        description: "Mon-Fri from 8am to 5pm.",
        links: [
            { label: phone, href: "tel:" + phone },
            // { label: phone2, href: "tel:" + phone2 }
        ]
    }
];

export const faqData = [
    {
        question: "How do I book a verified mechanic?",
        answer: "Open the Oga Mechanic app, tap Find a Mechanic, choose your service category, enter or pin your vehicle location, and add your car details. Nearby verified mechanics receive your request immediately and you can track their arrival live."
    },
    {
        question: "How does live repair tracking and safety work?",
        answer: "Every repair booking includes step-by-step live status tracking from request acceptance to completion. When your mechanic arrives, they confirm an arrival verification code with you, and any additional faults discovered during inspection require your direct approval in the app before extra work begins."
    },
    {
        question: "What if I can't find a specific spare part or car in the Shop?",
        answer: "Use the Product Requests feature in the app. Post the part or vehicle you need along with your car details, reference photos, and target budget, and verified merchants who have it in stock will send matching offers straight to you."
    },
    {
        question: "How does VIN history verification work?",
        answer: "Enter any 17-character Vehicle Identification Number in the app's VIN Search tool, or tap Check VIN on any listed vehicle, to view factory specifications, recall checks, and verified Oga Mechanic service history."
    },
    {
        question: "How are mechanics and auto sellers verified?",
        answer: "Every mechanic, spare parts merchant, and vehicle rental partner completes identity verification and profile review before they can accept jobs or publish listings on Oga Mechanic."
    },
    {
        question: "Do you offer emergency towing and vehicle rentals?",
        answer: "Yes. You can request emergency towing vans directly from the Home screen or browse self-drive and chauffeured rental vehicles with clear daily pricing."
    },
    {
        question: "Can I join as a mechanic, sell cars or spare parts, or list my car for rent?",
        answer: "Yes. Download the Oga Mechanic app, sign up, and complete identity verification for the role you want. Certified mechanics can accept nearby repair jobs, while verified merchants and vehicle owners can list spare parts, cars for sale, or rental vehicles (self-drive or chauffeured) directly from their seller dashboard."
    },
    {
        question: "Is Oga Mechanic free to use?",
        answer: "Yes. Vehicle owners use Oga Mechanic free and only pay for repairs, parts, or rentals they book (VIN checks and Product Requests are free). Verified mechanics pay no monthly fee, with a flat 20% platform commission taken only on completed jobs. Auto merchants and vehicle rental hosts get 2 free starter listings, then ₦15,000/month inside the app for unlimited listings."
    }
];
