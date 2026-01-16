import React from "react";
import { Form, Input, Button, Card, Row, Col, Typography, message } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  SendOutlined,
  ContactsOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Received values of form: ", values);
    message.success("Message sent successfully!");
    form.resetFields();
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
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
          padding: "100px 20px",
          color: "white",
          marginBottom: 0,
          borderRadius: 0,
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
          <ContactsOutlined
            style={{ fontSize: 48, color: "#40a9ff", marginBottom: 16 }}
          />
          <Title level={1} style={{ color: "white", marginBottom: 16 }}>
            Contact Us
          </Title>
          <Paragraph
            style={{
              fontSize: "1.2rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            We'd love to hear from you. Reach out to us for any queries or
            admissions information.
          </Paragraph>
        </motion.div>
      </div>

      <div
        style={{
          padding: "60px 20px",
          background: "var(--bg-color)",
          minHeight: "60vh",
          transition: "background 0.3s ease",
        }}
      >
        <div
          className="section-container"
          style={{ marginTop: -80, position: "relative", zIndex: 10 }}
        >
          <Row gutter={[32, 32]} align={"stretch"}>
            {/* Contact Form */}
            <Col xs={24} lg={14} style={{ display: "flex" }}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                style={{ flex: 1 }}
              >
                <Card
                  className="info-card"
                  bordered={false}
                  title={
                    <Title level={3} style={{ marginBottom: 0 }}>
                      Send us a Message
                    </Title>
                  }
                  style={{ height: "100%" }}
                >
                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    size="large"
                  >
                    <Row gutter={16}>
                      <Col xs={24} md={12}>
                        <Form.Item
                          name="name"
                          rules={[
                            {
                              required: true,
                              message: "Please input your name!",
                            },
                          ]}
                        >
                          <Input placeholder="Your Name" />
                        </Form.Item>
                      </Col>
                      <Col xs={24} md={12}>
                        <Form.Item
                          name="email"
                          rules={[
                            {
                              required: true,
                              message: "Please input your email!",
                            },
                            {
                              type: "email",
                              message: "Please enter a valid email!",
                            },
                          ]}
                        >
                          <Input placeholder="Your Email" />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Form.Item
                      name="subject"
                      rules={[
                        {
                          required: true,
                          message: "Please input the subject!",
                        },
                      ]}
                    >
                      <Input placeholder="Subject" />
                    </Form.Item>
                    <Form.Item
                      name="message"
                      rules={[
                        {
                          required: true,
                          message: "Please input your message!",
                        },
                      ]}
                    >
                      <TextArea
                        rows={5}
                        placeholder="Write your message here..."
                      />
                    </Form.Item>
                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        icon={<SendOutlined />}
                        block
                        size="large"
                      >
                        SendMessage
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </motion.div>
            </Col>

            {/* Contact Info */}
            <Col xs={24} lg={10}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ delay: 0.2 }}
                style={{ height: "100%" }}
              >
                <Card
                  className="info-card"
                  bordered={false}
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ marginBottom: 40 }}>
                    <Title level={3}>Get in Touch</Title>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        marginBottom: 20,
                      }}
                    >
                      <EnvironmentOutlined
                        style={{
                          fontSize: 24,
                          color: "#1677ff",
                          marginRight: 16,
                          marginTop: 4,
                        }}
                      />
                      <div>
                        <Text strong style={{ fontSize: "1.1rem" }}>
                          Address
                        </Text>
                        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                          SRMKV - MCPE Campus,
                          <br />
                          Periyanaickenpalayam SRMKV (Post),
                          <br />
                          Coimbatore, State - 500001
                        </Paragraph>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 20,
                      }}
                    >
                      <PhoneOutlined
                        style={{
                          fontSize: 24,
                          color: "#52c41a",
                          marginRight: 16,
                        }}
                      />
                      <div>
                        <Text strong style={{ fontSize: "1.1rem" }}>
                          Phone
                        </Text>
                        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                          +91 8012533973
                        </Paragraph>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <MailOutlined
                        style={{
                          fontSize: 24,
                          color: "#eb2f96",
                          marginRight: 16,
                        }}
                      />
                      <div>
                        <Text strong style={{ fontSize: "1.1rem" }}>
                          Email
                        </Text>
                        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                          SRMKVmcpe@gmail.com
                        </Paragraph>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ flex: 1, borderRadius: 12, overflow: "hidden" }}
                  >
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1002136.7991671754!2d75.96212513445643!3d11.143371588636999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7639c7b9e61%3A0x598e2cd7f0d15ac!2sMaruthi%20college%20of%20physical%20education!5e0!3m2!1sen!2sin!4v1767708932926!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      title="College Location"
                    ></iframe>
                  </div>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Contact;
