import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Staff from "./pages/Staff.jsx";
import Students from "./pages/Students.jsx";
import SchoolInfoPage from "./pages/SchoolInfoPage.jsx";
import { Footer, Header } from "./components/SiteLayout.jsx";
import { GoogleProvider } from "./auth/GoogleContext.jsx";

function App() {
  useEffect(() => {
    document.title = "Good Will Nursery And Primary School";
  }, []);

  return (
    <GoogleProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/programmes"
          element={
            <SchoolInfoPage
              title="Our Programmes"
              eyebrow="LEARNING AT GOODWILL"
              description="Explore the learning journey at Good Will Nursery And Primary School. Programme details will be shared here."
            />
          }
        />
        <Route
          path="/admissions"
          element={
            <SchoolInfoPage
              title="Admissions"
              eyebrow="JOIN OUR SCHOOL"
              description="Admissions information and application guidance will be shared here."
            />
          }
        />
        <Route
          path="/news-events"
          element={
            <SchoolInfoPage
              title="News & Events"
              eyebrow="SCHOOL LIFE"
              description="School news and upcoming events will be shared here."
            />
          }
        />
        <Route
          path="/gallery"
          element={
            <SchoolInfoPage
              title="Gallery"
              eyebrow="MOMENTS AT GOODWILL"
              description="Photos and moments from school life will be featured here."
            />
          }
        />
        <Route
          path="/contact"
          element={
            <SchoolInfoPage
              title="Contact"
              eyebrow="GET IN TOUCH"
              description="School contact details and enquiry information will be shared here."
            />
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </GoogleProvider>
  );
}

export default App;
