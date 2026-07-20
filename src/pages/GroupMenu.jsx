import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Camera, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const GroupMenu = () => {
  const { groupId } = useParams();
  const groupName = groupId === 'kelompok-1' ? 'Kelompok 1' : 'Kelompok 2';

  return (
    <div className="group-menu">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {groupName}
      </motion.h1>

      <div className="menu-options">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link to={`/${groupId}/proker`} className="menu-card glass">
            <div className="icon-wrap">
              <Camera size={36} color="#ffffff" />
            </div>
            <h2>Foto Proker</h2>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link to={`/${groupId}/fun-moment`} className="menu-card glass">
            <div className="icon-wrap">
              <Users size={36} color="#ffffff" />
            </div>
            <h2>Us and Our Fun Moment</h2>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default GroupMenu;
