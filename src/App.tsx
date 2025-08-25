import React, { Suspense, useState, useEffect, type ReactNode } from "react";
import "@/App.css";
import AppLogo from "@/assets/Logo_W.png";


const Layout = React.lazy(async () => {
  return Promise.all([
    import("@/pages/layouts/main"),
    new Promise((resolve) => setTimeout(resolve, 3000)),
  ]).then(([moduleExports]) => moduleExports);
});

const LoadingIndicator = () => {
  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    const duration = 3000;
    const interval = 100;
    const increment = 100 / (duration / interval);

    const intervalId = setInterval(() => {
      setProgressWidth((prevWidth) => {
        const newWidth = prevWidth + increment;
        if (newWidth >= 100) {
          clearInterval(intervalId);
          return 100;
        }
        return newWidth;
      });
    }, interval);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="select-none w-screen h-screen flex flex-col justify-center items-center bg-gray-950 text-white">
      <img src={AppLogo} className="size-32" alt="logo" />
      <div className="h-2 w-48 bg-gray-600 rounded-full">
        <div
          className="h-2 bg-gray-100 rounded-full"
          style={{
            width: `${progressWidth}%`,
            transition: "width 0.1s linear",
          }}
        ></div>
      </div>
    </div>
  );
};

const FadeInWrapper = ({ children }: { children: ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsVisible(true);
    }, 4999);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={`fade-out ${isVisible ? "bg-visible" : ""}`}>
      {children}
    </div>
  );
};

function App() {
  return (
    <FadeInWrapper>
      <Suspense fallback={<LoadingIndicator />}>
        <Layout/>
      </Suspense>
    </FadeInWrapper>
  );
}

export default App;
