CREATE DATABASE DB_BREAD_CLOUD;
USE DB_BREAD_CLOUD;

CREATE TABLE TBL_MEMBER (
                            M_NO				INT AUTO_INCREMENT,
                            M_ID				VARCHAR(20) UNIQUE,
                            M_PW				VARCHAR(100) NOT NULL,
                            M_MAIL				VARCHAR(50) NOT NULL,
                            M_PHONE				VARCHAR(20) NOT NULL,
                            M_GOOGLE_ID			VARCHAR(50) UNIQUE,
                            M_PROFILE_THUM		VARCHAR(100) DEFAULT '',
                            M_REG_DATE			DATETIME DEFAULT NOW(),
                            M_MOD_DATE			DATETIME DEFAULT NOW(),
                            PRIMARY KEY(M_NO)
);

SELECT * FROM TBL_MEMBER;

CREATE TABLE TBL_BREAD(
                          B_NO            INT AUTO_INCREMENT,
                          B_NAME              VARCHAR(30)      UNIQUE NOT NULL,
                          B_PRICE             INT            NOT NULL,
                          B_CATEGORY          VARCHAR(30)      NOT NULL,
                          B_RANK              INT,
                          B_REG_DATE          TIMESTAMP      DEFAULT NOW(),
                          B_MOD_DATE          TIMESTAMP      DEFAULT NOW(),
                          B_IMG_NAME1         VARCHAR(100)   NOT NULL,
                          B_IMG_NAME2         VARCHAR(100)   NOT NULL,
                          B_IMG_NAME3         VARCHAR(100),
                          B_IMG_NAME4         VARCHAR(100),
                          B_IMG_NAME5         VARCHAR(100),
                          B_IMG_NAME6         VARCHAR(100),
                          B_IMG_NAME7         VARCHAR(100),
                          B_IMG_NAME8         VARCHAR(100),
                          B_DETAIL_IMG_NAME   VARCHAR(100)   NOT NULL,
                          AL_NO           	   INT            NOT NULL,
                          B_WEIGHT            VARCHAR(10)      NOT NULL,
                          B_IS_SOLD_OUT       BOOLEAN         DEFAULT 0,
                          B_USED_LIMIT        INT      NOT NULL,
                          B_MADE_DATE         VARCHAR(50)      NOT NULL,
                          SM_NO               VARCHAR(30)           NOT NULL,
                          B_ORIGIN            VARCHAR(30)      NOT NULL,
                          B_LIMIT_SALES_COUNT   INT            NOT NULL,
                          B_INVENTORY         INT            NOT NULL,
                          PRIMARY KEY(B_NO)
);
SELECT * FROM TBL_BREAD;

CREATE TABLE TBL_ADMIN(
                          A_NO			INT 		AUTO_INCREMENT,
                          A_ID			VARCHAR(30) UNIQUE	NOT NULL,
                          A_PW			VARCHAR(100) 		NOT NULL,
                          A_PHONE			VARCHAR(30) 		NOT NULL,
                          A_MAIL			VARCHAR(50) 		NOT NULL,
                          A_PART			INT					NOT NULL,
                          A_POSITION 		INT 				NOT NULL,
                          A_REG_DATE		TIMESTAMP 			DEFAULT NOW(),
                          A_MOD_DATE 		TIMESTAMP,
                          AS_NO			INT					DEFAULT 1,
                          PRIMARY KEY(A_NO),
                          FOREIGN KEY (A_PART) REFERENCES TBL_ADMIN_PART(PART_NO),
                          FOREIGN KEY (A_POSITION) REFERENCES TBL_ADMIN_POSITION(POSITION_NO),
                          FOREIGN KEY (AS_NO) REFERENCES TBL_ADMIN_STATUS(AS_NO)
);

SELECT * FROM TBL_ADMIN;

CREATE TABLE TBL_ADMIN_STATUS(
                                 AS_NO		INT 			AUTO_INCREMENT,
                                 AS_NAME		VARCHAR(10)		NOT NULL,
                                 AS_REG_DATE	TIMESTAMP 		DEFAULT NOW(),
                                 AS_MOD_DATE	TIMESTAMP,
                                 PRIMARY KEY(AS_NO)
);

SELECT * FROM TBL_ADMIN_STATUS;

INSERT INTO TBL_ADMIN_STATUS(AS_NAME) VALUES('승인대기');
INSERT INTO TBL_ADMIN_STATUS(AS_NAME) VALUES('승인완료');

CREATE TABLE TBL_ADMIN_PART(
                               PART_NO			INT 			AUTO_INCREMENT,
                               PART_NAME			VARCHAR(20)		NOT NULL,
                               PART_REG_DATE		TIMESTAMP 		DEFAULT NOW(),
                               PART_MOD_DATE		TIMESTAMP,
                               PRIMARY KEY(PART_NO)
);

SELECT * FROM TBL_ADMIN_PART;

INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('상품관리부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('기술부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('총무부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('경리부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('개발부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('품질관리부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('해외영업부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('국내영업부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('고객관리부');
INSERT INTO TBL_ADMIN_PART(PART_NAME) VALUES('대표이사');



CREATE TABLE TBL_ADMIN_POSITION(
                                   POSITION_NO				INT 			AUTO_INCREMENT,
                                   POSITION_NAME			VARCHAR(20)		NOT NULL,
                                   POSITION_REG_DATE		TIMESTAMP 		DEFAULT NOW(),
                                   POSITION_MOD_DATE		TIMESTAMP,
                                   PRIMARY KEY(POSITION_NO)
);
SELECT * FROM TBL_ADMIN_POSITION;

INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('사원');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('주임');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('대리');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('과장');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('차장');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('부장');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('수석부장');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('부사장');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('사장');
INSERT INTO TBL_ADMIN_POSITION(POSITION_NAME) VALUES('CEO');