CREATE DATABASE IF NOT EXISTS thesis_experiment
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE thesis_experiment;

CREATE TABLE IF NOT EXISTS participants (
  id INT NOT NULL AUTO_INCREMENT,
  participantcode VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  agerange ENUM('18-25','26-35','36+') NOT NULL,
  fieldofstudy VARCHAR(100) NOT NULL,
  priorexperience ENUM('none','some','extensive') NOT NULL,
  visioncorrection ENUM('none','glasses','contacts') NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_participantcode (participantcode)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS responses_closed (
  id INT NOT NULL AUTO_INCREMENT,
  participant_id INT NOT NULL,
  item_id VARCHAR(50) NOT NULL,
  notation VARCHAR(50) NOT NULL,
  image_path VARCHAR(255) NOT NULL,
  statement_text TEXT NOT NULL,
  answer ENUM('TRUE','FALSE','IDK') NOT NULL,
  difficulty TINYINT UNSIGNED NOT NULL,
  rt_ms INT DEFAULT NULL,
  rt_screen1_ms INT DEFAULT NULL,
  rt_screen2_ms INT DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_responses_closed_participant (participant_id),
  CONSTRAINT fk_responses_closed_participant
    FOREIGN KEY (participant_id) REFERENCES participants(id)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tlx_response (
  response_id BIGINT NOT NULL AUTO_INCREMENT,
  session_id BIGINT NOT NULL,
  notation_id SMALLINT NOT NULL,
  answered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  mental_demand SMALLINT NOT NULL,
  physical_demand SMALLINT NOT NULL,
  temporal_demand SMALLINT NOT NULL,
  performance SMALLINT NOT NULL,
  effort SMALLINT NOT NULL,
  frustration SMALLINT NOT NULL,
  PRIMARY KEY (response_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
