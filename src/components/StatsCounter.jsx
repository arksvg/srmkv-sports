import React, { useEffect } from 'react';
import { Typography } from 'antd';
import { motion, useSpring, useTransform } from 'framer-motion';

const { Title, Text } = Typography;

const Counter = ({ value, label, suffix = '+' }) => {
  const springValue = useSpring(0, { bounce: 0, duration: 2000 });
  const displayValue = useTransform(springValue, (latest) => Math.round(latest));

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  return (
    <div style={{ textAlign: 'center' }}>
      <motion.div>
        <Title level={2} style={{ color: '#1677ff', marginBottom: 0, fontSize: '3rem' }}>
          <motion.span>{displayValue}</motion.span>{suffix}
        </Title>
        <Text strong style={{ fontSize: '1.2rem', color: '#4a5568' }}>{label}</Text>
      </motion.div>
    </div>
  );
};

export default Counter;
