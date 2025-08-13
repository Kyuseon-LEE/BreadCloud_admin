# BreadCloud Admin - Node.js
BreadCloud Admin은 Node.js를 이용한 빵 구매 사이트의 **관리자 전용 페이지**입니다.  
관리자는 이 페이지를 통해 제품, 주문, 사용자 정보를 효율적으로 관리하고, 사이트 운영 현황을 실시간으로 확인할 수 있습니다.

##  사용 기술 스택
- Node.js: JavaScript 런타임 환경
- MYSQL: MYSQL 데이터베이스
- JWT 인증, REST API  
---

##  주요 기능

- **제품 관리**: 제품 등록, 수정, 삭제  
- **주문 관리**: 주문 내역 확인, 상태 변경  
- **사용자 관리**: 회원 정보 조회 및 관리  
- **통계 대시보드**: 판매 현황 및 사용자 활동 통계 시각화  
---

##  프로젝트 구조

```
BreadCloud_admin/
├── config/ # 환경 설정 및 Passport 인증 설정
├── controllers/ # REST API 컨트롤러
├── models/ # 데이터베이스 모델
├── routes/ # 라우터 정의
├── public/ # 정적 파일 (CSS, JS, 이미지 등)
├── views/ # EJS 템플릿 파일
├── logs/ # 로그 파일 저장 디렉토리
├── .env # 환경 변수 파일 (Git 제외)
└── package.json # 프로젝트 정보 및 의존성
```
##  API 문서
| 구분 | 메서드 | 엔드포인트 | 요청 예시 | 설명 |
|------|--------|------------|-----------|------|
| **제품 목록 조회** | GET | `/api/products` | 없음 | 전체 제품 목록 조회 |
| **제품 추가** | POST | `/api/products` | `{ "name": "바게트", "price": 2500, "inventory": 40 }` | 새 제품 등록 |
| **제품 수정** | PUT | `/api/products/:id` | `{ "price": 2600 }` | 특정 제품 정보 수정 |
| **제품 삭제** | DELETE | `/api/products/:id` | 없음 | 특정 제품 삭제 |
| **주문 목록 조회** | GET | `/api/orders` | 없음 | 전체 주문 내역 조회 |
| **주문 상태 변경** | PATCH | `/api/orders/:id` | `{ "status": "배송중" }` | 특정 주문 상태 변경 |
| **회원 목록 조회** | GET | `/api/users` | 없음 | 전체 회원 목록 조회 |

