import carrykiddos from "./assets/carrykiddos-1890.webp";
import carrykiddosSmall from "./assets/carrykiddos-960.webp";
import accreditation from "./assets/accreditation-1908.webp";
import accreditationSmall from "./assets/accreditation-960.webp";
import booking from "./assets/booking-1580.webp";
import bookingSmall from "./assets/booking-800.webp";
import careerhub from "./assets/careerhub-1580.webp";
import careerhubSmall from "./assets/careerhub-800.webp";
import newsApp from "./assets/news-app.webp";

const fullWidth =
  "(max-width: 760px) calc(100vw - 38px), (max-width: 1360px) calc(100vw - 80px), 1278px";
const halfWidth =
  "(max-width: 760px) calc(100vw - 38px), (max-width: 1360px) 50vw, 640px";

export const projects = [
  {
    id: "carrykiddos",
    layout: "wide",
    name: "CarryKiddos",
    kind: "School transport platform",
    description:
      "A school transport platform that lets schools and parents follow every child's journey, with live bus tracking, route management, roll call and safety alerts. Schools get a web portal, while drivers and parents each have their own mobile app.",
    url: "https://carrykiddos.com",
    linkLabel: "Visit carrykiddos.com",
    image: {
      src: carrykiddos,
      srcSet: `${carrykiddosSmall} 960w, ${carrykiddos} 1890w`,
      sizes: fullWidth,
      width: 1890,
      height: 822,
      alt: "CarryKiddos home page",
    },
  },
  {
    id: "accreditation",
    layout: "wide",
    name: "GCPS Accreditation",
    kind: "Applications platform",
    description:
      "An accreditation platform for the Ghana College of Physicians and Surgeons, from application and payment to inspection and certificate.",
    url: "https://accreditation.gcps.edu.gh",
    linkLabel: "Visit accreditation.gcps.edu.gh",
    image: {
      src: accreditation,
      srcSet: `${accreditationSmall} 960w, ${accreditation} 1908w`,
      sizes: fullWidth,
      width: 1908,
      height: 825,
      alt: "Ghana College of Physicians and Surgeons accreditation home page",
    },
  },
  {
    id: "booking",
    layout: "half",
    name: "GCTU Facility Booking",
    kind: "Venue booking platform",
    description:
      "A booking platform for campus facilities at Ghana Communication Technology University.",
    url: "https://booking.gctu.edu.gh",
    linkLabel: "Visit booking.gctu.edu.gh",
    image: {
      src: booking,
      srcSet: `${bookingSmall} 800w, ${booking} 1580w`,
      sizes: halfWidth,
      width: 1580,
      height: 729,
      alt: "GCTU Facility Booking home page",
    },
  },
  {
    id: "careerhub",
    layout: "half",
    name: "GCTU CareerHub",
    kind: "Careers portal",
    description:
      "An industrial attachment and career portal for GCTU students and partners.",
    url: "https://industrial.gctu.edu.gh",
    linkLabel: "Visit CareerHub",
    image: {
      src: careerhub,
      srcSet: `${careerhubSmall} 800w, ${careerhub} 1580w`,
      sizes: halfWidth,
      width: 1580,
      height: 687,
      alt: "GCTU CareerHub home page",
    },
  },
  {
    id: "news-app",
    layout: "phone",
    name: "GCTU News App",
    kind: "Mobile app",
    description:
      "A mobile news app for the university, with breaking news, categorised feeds and announcements.",
    url: "https://expo.dev/accounts/israeloho/projects/GCTUNewsApp/builds/f77f78a8-7bd4-408e-a72a-1ed3a3584b37",
    linkLabel: "Download the app",
    image: {
      src: newsApp,
      width: 398,
      height: 805,
      alt: "GCTU News App home screen on a phone",
    },
  },
];
