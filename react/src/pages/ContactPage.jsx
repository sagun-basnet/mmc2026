import axios from "axios";
import React, { useEffect, useState } from "react";

const ContactPage = () => {
  const [data, setData] = useState([]);
  const fetchData = async () => {
    await axios
      .get("http://localhost:5555/api/get-user")
      .then((res) => {
        console.log(res);
        setData(res.data.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <img src={`http://localhost:5555${data[2]?.profile}`} alt="image" />
    </>
  );
};

export default ContactPage;
