import React, { useState, useEffect } from "react";
import { Layout, Menu, Button } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import {
  HomeOutlined,
  TrophyOutlined,
  ContactsOutlined,
  SunOutlined,
  MoonOutlined,
} from "@ant-design/icons";
import { useTheme } from "../context/ThemeContext";

const { Header, Content, Footer } = Layout;

const MainLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMenuClick = ({ key }) => {
    if (key) {
      navigate(key);
    }
  };

  const navItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: isMobile ? null : "Home",
    },
    {
      key: "/sports",
      icon: <TrophyOutlined />,
      label: isMobile ? null : "Sports",
    },
    {
      key: "/contact",
      icon: <ContactsOutlined />,
      label: isMobile ? null : "Contact",
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "transparent" }}>
      <Header
        style={{
          padding: isMobile ? "0 16px" : "0 50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "var(--header-bg)", // Ensure we use the theme variable
          transition: "all 0.3s ease",
        }}
      >
        <div className="logo" style={{ whiteSpace: "nowrap", marginRight: 16 }}>
          SRMKV - MCPE
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            flex: 1,
            justifyContent: "flex-end",
            overflow: "hidden",
          }}
        >
          <Menu
            theme={isDarkMode ? "dark" : "light"}
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={navItems}
            onClick={handleMenuClick}
            style={{
              borderBottom: "none",
              background: "transparent",
              // On mobile, let the menu take available space but compress
              flex: 1,
              justifyContent: "flex-end",
              minWidth: 0,
              display: "flex",
            }}
            disabledOverflow={true} // Prevents Antd from collapsing into "..."
          />

          <Button
            shape="circle"
            icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggleTheme}
            type="text"
            aria-label="Toggle theme"
            style={{
              marginLeft: 8,
              color: isDarkMode ? "#fff" : "inherit",
              flexShrink: 0,
            }}
          />
        </div>
      </Header>

      <Content style={{ padding: "0" }}>{children}</Content>

      <Footer>SRMKV - MCPE ©{new Date().getFullYear()} - Coimbatore</Footer>
    </Layout>
  );
};

export default MainLayout;
