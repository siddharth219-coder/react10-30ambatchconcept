import React, { useState } from "react";
import { OrbitProgress } from "react-loading-indicators";


const LoadingOnly = () => {
  const [loading, setLoading] = useState(false);

  const startLoading = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 3000); // 3 seconds loading
  };

  return (
    <div className="container">
      <button onClick={startLoading}>Start Loading</button>

      {loading && <div className="spinner"><OrbitProgress color="#32cd32" size="medium" text="" textColor="" /></div>}
    </div>
  );
};

export default LoadingOnly;