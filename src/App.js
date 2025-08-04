import { useEffect, useState } from "react";
import "./App.css";
import Container from "@mui/material/Container";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import moment from "moment";
import "moment/min/locales";
import "./i18n";
import { useTranslation } from "react-i18next";
moment.locale("ar");
let cancelAxios = null;
function App() {

  const { t, i18n } = useTranslation();
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });
  const [date, setDate] = useState("");
  const [language, setLanguage] = useState("ar");

  function handleLanguage() {
    if (language == "en") {
      setLanguage("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      setLanguage("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setDate(moment().format("Do MMMM YYYY , h:mm a"));
  }
  useEffect(() => {
    i18n.changeLanguage("ar");
    setDate(moment().format("Do MMMM YYYY , h:mm a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=31.4598&lon=34.4684&appid=ae682101372374977abf3113da6f8fd0",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        }
      )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 273.15);
        const min = Math.round(response.data.main.temp_min - 273.15);
        const max = Math.round(response.data.main.temp_max - 273.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;
        setTemp({
          number: responseTemp,
          description: description,
          min: min,
          max: max,
          icon: ` https://openweathermap.org/img/wn/${icon}@2x.png`,
        });
      })
      .catch(function (error) {
        console.log(error);
      });
    return () => {
      cancelAxios();
    };
  }, []);

  return (
    <div
      className="App"
      style={{
        backgroundColor: "blue",
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "100%" }}>
        <Container
          maxWidth="sm"
          style={{
            backgroundColor: "rgb(28 52 91 / 36%)",
            color: "white",
            padding: "10px",
            borderRadius: "20px ",
            boxShadow: "0px 11px 1px rgba(0,0,0,0.5)",
            width: "100%",
          }}
        >
          <div
            dir={language == "ar" ? "rtl" : "ltr"}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "start",
              marginBottom: "-30px",
            }}
          >
            <h1 style={{ fontSize: "40px", marginRight: "20px" }}>
              {t("Khan Yunis")}
            </h1>
            <h6 style={{ fontSize: "25px", marginRight: "20px" }}>{date}</h6>
          </div>
          <hr style={{ borderColor: "cyan" }}></hr>
          <div
            dir={language == "ar" ? "rtl" : "ltr"}
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <div
              style={{
                marginRight: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "start",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "-50px",
                }}
              >
                <h2
                  style={{
                    fontSize: "80px",
                  }}
                >
                  {temp.number}
                </h2>
                <img src={temp.icon} alt="" />
              </div>
              <h6
                style={{
                  fontSize: "20px",
                  marginBottom: "-5px",
                  marginTop: "-60px",
                  fontWeight: "lighter",
                }}
              >
                {t(temp.description)}
              </h6>
              <div style={{ display: "flex", gap: "10px" }}>
                <p>
                  {t("min")} : {temp.min}
                </p>
                <p>|</p>
                <p>
                  {t("max")} : {temp.max}
                </p>
              </div>
            </div>
            <CloudIcon style={{ fontSize: "200px" }} />
          </div>
        </Container>
        <div style={{}}>
          <Button
            onClick={handleLanguage}
            style={{
              color: "white",
              marginTop: "20px",
              marginLeft: "-450px",
            }}
            variant="outlined"
          >
            {language == "en" ? "Arabic" : "انجليزي"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
