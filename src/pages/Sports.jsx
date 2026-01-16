import React, { useState } from 'react';
import { Card, Row, Col, Modal, Typography, Button, Divider, Tabs } from 'antd';
import { motion } from 'framer-motion';

import sportsData from '../data/sportsData.json';
import indoorSportsData from '../data/indoorSportsData.json';

const { Meta } = Card;
const { Title, Paragraph } = Typography;
const { TabPane } = Tabs;

const Sports = () => {
  const [selectedSport, setSelectedSport] = useState(null);
  const [activeTab, setActiveTab] = useState('outdoor');

  const dataSource =
    activeTab === 'outdoor' ? sportsData : indoorSportsData;

  return (
    <div className="section-container">
      {/* Tabs */}
      <Tabs
        defaultActiveKey="outdoor"
        centered
        onChange={(key) => {
          setActiveTab(key);
          setSelectedSport(null);
        }}
      >
        <TabPane tab="Outdoor Sports" key="outdoor" />
        <TabPane tab="Indoor Sports" key="indoor" />
      </Tabs>

      {/* Cards */}
      <Row gutter={[24, 24]}>
        {dataSource.map((sport) => (
          <Col xs={24} sm={12} md={8} lg={6} key={sport.id}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Card
                hoverable
                cover={<div className="sport-card-image">
      <img src={sport.image} alt={sport.title} />
    </div>}
                onClick={() => setSelectedSport(sport)}
              >
                <Meta
                  title={sport.title}
                  description={sport.description.slice(0, 80) + '...'}
                />
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>

      {/* Modal */}
      <Modal
        open={!!selectedSport}
        footer={null}
        onCancel={() => setSelectedSport(null)}
        width={900}
      >
        {selectedSport && (
          <>
            <Title level={3}>{selectedSport.title}</Title>
            <Paragraph>{selectedSport.description}</Paragraph>

            <Divider>Rules</Divider>
            <ul>
              {selectedSport.rules.map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ul>

            <Divider />
            <div style={{ position: 'relative', paddingBottom: '56.25%' }}>
              <iframe
                src={selectedSport.videoUrl}
                title={selectedSport.title}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                }}
                allowFullScreen
              />
            </div>

            <Button
              type="primary"
              onClick={() => setSelectedSport(null)}
              style={{ marginTop: 20 }}
            >
              Close
            </Button>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Sports;
