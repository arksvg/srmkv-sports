import React from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  List,
  Divider,
  Statistic,
  Button,
  Image,
} from "antd";
import {
  BankOutlined,
  RocketOutlined,
  AimOutlined,
  CheckCircleFilled,
  TeamOutlined,
  TrophyOutlined,
  ReadOutlined,
  SafetyCertificateOutlined,
  GlobalOutlined,
  ExperimentOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import Counter from "../components/StatsCounter";

const { Title, Paragraph, Text } = Typography;

const Home = () => {
  const goals = [
    "Achieve academic excellence in all disciplines.",
    "Promote holistic development of students.",
    "Foster a culture of research and innovation.",
    "Engage with the community for social welfare.",
    "Build state-of-the-art infrastructure.",
  ];

  const features = [
    {
      icon: (
        <SafetyCertificateOutlined style={{ fontSize: 32, color: "#1677ff" }} />
      ),
      title: "Certified Excellence",
      desc: "Accredited by top educational bodies with 'A+' grade for maintaining high standards.",
    },
    {
      icon: <TeamOutlined style={{ fontSize: 32, color: "#52c41a" }} />,
      title: "Expert Faculty",
      desc: "Learn from industry veterans and PhD scholars dedicated to mentorship.",
    },
    {
      icon: <GlobalOutlined style={{ fontSize: 32, color: "#722ed1" }} />,
      title: "Global Opportunities",
      desc: "Exchange programs and placements with Fortune 500 companies worldwide.",
    },
    {
      icon: <ExperimentOutlined style={{ fontSize: 32, color: "#fa8c16" }} />,
      title: "Modern Labs",
      desc: "Cutting-edge laboratories for Physics, Chemistry, and Computer Science.",
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 32, color: "#eb2f96" }} />,
      title: "Sports & Arts",
      desc: "Award-winning sports teams and cultural clubs to nurture every talent.",
    },
    {
      icon: <ReadOutlined style={{ fontSize: 32, color: "#13c2c2" }} />,
      title: "Huge Library",
      desc: "Access to over 50,000 books, journals, and digital resources.",
    },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <div>
      {/* Hero Section */}
      <div
        className="hero-section"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #001529 0%, #00474f 100%)",
          padding: "clamp(60px, 10vh, 120px) 20px",
          color: "white",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage:
              'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=2000")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ position: "relative", zIndex: 1, textAlign: "center" }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <BankOutlined
              style={{ fontSize: 64, color: "#40a9ff", marginBottom: 20 }}
            />
          </motion.div>
          <Title
            level={1}
            style={{
              color: "white",
              fontSize: "clamp(2rem, 8vw, 4rem)",
              margin: 0,
              letterSpacing: "-1px",
              lineHeight: 1.2,
            }}
          >
            Sri Ramakrishna Mission Vidyalaya
          </Title>
          <Title
            level={3}
            style={{
              color: "white",
              fontSize: "clamp(1.5rem, 6vw, 3.75rem)",
              margin: 0,
              letterSpacing: "-1px",
              marginBottom: 20,
              lineHeight: 1.2,
            }}
          >
            Maruthi College of Physical Education
          </Title>
          <Button
            onClick={() => window.open("https://srkvmcpe.org/", "_blank")}
            type="primary"
            size="large"
            shape="round"
            icon={<RocketOutlined />}
            style={{ height: 50, padding: "0 40px", fontSize: "1.1rem" }}
          >
            Explore Programs
          </Button>
        </motion.div>
      </div>

      {/* Stats Section */}
      {/* Stats Section */}
      <div
        style={{
          background: "var(--card-bg)",
          padding: "60px 20px",
          marginTop: "-50px",
          position: "relative",
          zIndex: 10,
          borderRadius: "40px 40px 0 0",
          transition: "background 0.3s ease",
        }}
      >
        <div className="section-container">
          <Row gutter={[32, 32]} justify="center">
            <Col xs={12} md={6}>
              <Counter value={50} label="Years of Excellence" />
            </Col>
            <Col xs={12} md={6}>
              <Counter value={12000} label="Students Enrolled" />
            </Col>
            <Col xs={12} md={6}>
              <Counter value={300} label="Faculty Members" />
            </Col>
            <Col xs={12} md={6}>
              <Counter value={100} suffix="%" label="Placement Rate" />
            </Col>
          </Row>
        </div>
      </div>

      {/* About Section */}
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <Title level={2} className="section-title">
            <BankOutlined style={{ marginRight: 10 }} /> About Us
          </Title>
          <Card
            className="info-card"
            bordered={false}
            style={{ textAlign: "center", padding: "20px" }}
          >
            
            <div style={{ marginBottom: "30px" }}>
              <Image
                src="/about.jpeg"
                alt="About SRMKV - MCPE"
                style={{
                  borderRadius: "20px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                  objectFit: "cover",
                }}
                width="100%"
                maxWidth={1000}
              />
            </div>
            <Paragraph style={{ fontSize: "1.2rem", lineHeight: "2" }}>
             Ramakrishna Math and Ramakrishna MissionRamakrishna Math and Ramakrishna Mission are twin organizations forming the core of a worldwide spiritual movement (known as Ramakrishna Movement or Vedanta Movement), which aims at harmony of religions, harmony of the East and the West, harmony of the ancient and the modern, spiritual fulfilment, all-round development of human faculties, social equality, and peace for all humanity, without any distinctions of creed, caste, race or nationality.
Ramakrishna MathRamakrishna Math is a monastic organization for men brought into existence by Sri Ramakrishna (1836-1886), the great 19th century saint of Bengal who is regarded as the Prophet of the Modern Age.Ramakrishna Mission Vidyalaya‘Vidyalaya’ is one of the branches of the well known Ramakrishna Math & Ramakrishna Mission which was started by Swami Vivekananda more than a hundred years ago and which has its Head Quarters at Belur Math, West Bengal.
Ramakrishna Mission is a registered society in which monks of Ramakrishna Math and lay devotees cooperate in conducting various types of social service mainly in India. It was founded by Sri Ramakrishna’s chief apostle, Swami Vivekananda (1863-1902), one of the foremost thinkers and religious leaders of the present age, who is regarded as ‘one of the main moulders of the modern world’, in the words of an eminent western scholar A. L. Basham. The Headquarters of these centres are situated in Belur Math, Howrah, W.B. All branch centres of the Ramakrishna Math come under the administrative control of the Board of Trustees, whereas all branch centres of the Ramakrishna Mission come under the administrative control of the Governing Body of the Ramakrishna Mission.The Ramakrishna Mission Vidyalaya, Coimbatore, now a vast complex of 14 educational service wings, commenced its activities in the 1930 with the blessings of Bhagavan Sri Ramakrishna. The Father of the Nation, Mahatma Gandhi, laid the foundation stone of the first wing, a school. Sri T.S. Avinashilingam, the Founder-Director, nurtured the Vidyalaya with his visionary and devoted service. Though it began humbly as a school with a single Harijan student under a thatched roof in Coimbatore in 1930, over the years it grew into a vast educational Complex. It is now spread over an area of 300 acres in Perianaickenpalayam, Coimbatore. The Vidyalaya was affiliated to the Ramakrishna Mission, Belur Math, Howrah, West Bengal, in January 1935. Swami Garishthanandaji Maharaj is now the Secretary of the Ramakrishna Mission Vidyalaya, Coimbatore. The Vidyalaya institutions are guided by a team of dedicated monks.
            </Paragraph>
          </Card>
        </motion.div>
      </div>

      {/* Why Choose Us */}
      <div
        style={{
          background: "var(--bg-color)",
          padding: "80px 0",
          transition: "background 0.3s ease",
        }}
      >
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <Title level={2} className="section-title">
              Why Choose SRMKV - MCPE?
            </Title>
            <Row gutter={[32, 32]}>
              {features.map((feature, index) => (
                <Col xs={24} md={8} key={index}>
                  <motion.div variants={fadeIn} whileHover={{ y: -10 }}>
                    <Card
                      className="info-card"
                      bordered={false}
                      style={{ height: "100%", textAlign: "center" }}
                    >
                      <div style={{ marginBottom: 20 }}>{feature.icon}</div>
                      <Title level={4}>{feature.title}</Title>
                      <Paragraph type="secondary">{feature.desc}</Paragraph>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="section-container">
        <Row gutter={[48, 48]} align="stretch">
          <Col xs={24} md={12} style={{ display: "flex" }}>
            <Card
              className="info-card"
              bordered={false}
              style={{
                background: "linear-gradient(135deg, #1677ff 0%, #0050b3 100%)",
                color: "white",
                flex: 1,
              }}
              bodyStyle={{ padding: 40 }}
            >
              <AimOutlined
                style={{
                  fontSize: 48,
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: 20,
                }}
              />
              <Title level={2} style={{ color: "white" }}>
                Vision
              </Title>
              <Paragraph
                style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.9)" }}
              >
                To be a globally recognized center of excellence in education by
                fostering innovation, integrity, and social responsibility while
                empowering students to achieve their highest potential.
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} md={12} style={{ display: "flex" }}>
            <Card
              className="info-card"
              bordered={false}
              style={{
                background: "linear-gradient(135deg, #52c41a 0%, #237804 100%)",
                color: "white",
                flex: 1,
              }}
              bodyStyle={{ padding: 40 }}
            >
              <RocketOutlined
                style={{
                  fontSize: 48,
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: 20,
                }}
              />
              <Title level={2} style={{ color: "white" }}>
                Mission
              </Title>
              <Paragraph
                style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.9)" }}
              >
                To provide a dynamic and inclusive learning environment that
                equips students with knowledge, professional skills, and ethical
                values, ensuring holistic development and continuous
                improvement.
              </Paragraph>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Goals Section */}
      <div
        style={{
          background: "var(--card-bg)",
          paddingBottom: 60,
          transition: "background 0.3s ease",
        }}
      >
        <div className="section-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Title level={2} className="section-title">
              <AimOutlined style={{ color: "#eb2f96" }} /> Our Goals
            </Title>
            <Card
              className="info-card"
              bordered={false}
              style={{ border: "1px solid #f0f0f0" }}
            >
              <List
                grid={{ gutter: 16, column: 1 }}
                dataSource={goals}
                renderItem={(item) => (
                  <List.Item>
                    <Card
                      type="inner"
                      hoverable
                      style={{ borderLeft: "4px solid #1677ff" }}
                    >
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <CheckCircleFilled
                          style={{
                            color: "#52c41a",
                            fontSize: 24,
                            marginRight: 16,
                          }}
                        />
                        <Text strong style={{ fontSize: "1.1rem" }}>
                          {item}
                        </Text>
                      </div>
                    </Card>
                  </List.Item>
                )}
              />
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;
