import axios from "axios";
import React, { useEffect, useState } from "react";

const AboutPage = () => {
  const [data, setData] = useState([]);
  const fetchData = async () => {
    await axios
      .get("http://localhost:5555/api/get-user")
      .then((res) => {
        console.log(res);
        setData(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <img src={`http://localhost:5555${data[0]?.profile}`} alt="image" />
    </>
  );
};

export default AboutPage;
