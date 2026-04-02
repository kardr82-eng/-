# 제일금속 (Jeil Metal) CMS Schema Design

이 문서는 비전문가 관리자가 웹사이트의 콘텐츠를 직접 수정할 수 있도록 설계된 Headless CMS(Sanity.io 또는 Strapi 기준)의 데이터 구조 설계안입니다.

## 1. Global Settings (전역 설정)
사이트 전반의 브랜드 아이덴티티를 관리합니다.

- **Site Name**: `string` (예: 제일금속)
- **Logo**: `image` (SVG/PNG)
- **Primary Color**: `color` (기본값: #D4AF37)
- **Contact Info**:
  - **Phone**: `string`
  - **Email**: `string`
  - **Address**: `string`
  - **Kakao Link**: `url`
  - **Instagram Link**: `url`

## 2. Hero Section (메인 히어로)
첫 화면의 강렬한 인상을 결정합니다.

- **Main Title**: `text` (줄바꿈 포함)
- **Sub Title**: `text`
- **Background Image**: `image`
- **CTA Button Text**: `string`
- **CTA Button Link**: `url`

## 3. Portfolio (포트폴리오)
프로젝트 리스트를 관리하는 핵심 모델입니다.

- **Title**: `string` (프로젝트 명)
- **Slug**: `slug` (URL 경로)
- **Category**: `string` (Enum: 조형물, 건축구조, 인테리어)
- **Main Image**: `image`
- **Gallery**: `array of images` (상세 페이지용)
- **Description**: `portableText` (서식 있는 텍스트)
- **Completion Date**: `date`
- **Featured**: `boolean` (메인 노출 여부)

## 4. About Us (회사 소개)
브랜드 철학 및 연혁을 관리합니다.

- **Philosophy Title**: `string`
- **Philosophy Content**: `text`
- **Experience Years**: `number`
- **Project Count**: `number`
- **Representative Image**: `image`
- **Quote**: `string`

## 5. SEO Metadata
검색 엔진 최적화를 위한 데이터입니다.

- **Meta Title**: `string`
- **Meta Description**: `text`
- **OG Image**: `image`

---

### CMS 연동 가이드 (Next.js/React)
1. **Sanity.io** 등을 통해 위 스키마를 생성합니다.
2. **Webhooks**를 설정하여 CMS 데이터 변경 시 사이트가 자동으로 재빌드되도록 합니다.
3. **Preview Mode**를 활성화하여 관리자가 수정 사항을 실시간으로 확인할 수 있게 합니다.
