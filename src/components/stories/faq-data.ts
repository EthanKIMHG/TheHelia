import type { Locale } from '@/components/header/types'

export type FaqItem = {
  question: Record<Locale, string>
  answer: Record<Locale, string>
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: {
      ko: '아기는 언제 신생아실로 이동하나요?',
      en: 'When will my baby move to the nursery?',
    },
    answer: {
      ko: `아기는 사전관찰실에서 로타바이러스와 RSV 검사를 마친 뒤 신생아실로 이동합니다. 신생아실로 이동한 후부터 젤리캠으로 아기를 보실 수 있습니다.`,
      en: `Your baby moves to the nursery after rotavirus and RSV testing in the observation room. You can start watching JellyCam once your baby is in the nursery.`,
    },
  },
  {
    question: {
      ko: '보호자 출입과 주차 등록은 어떻게 하나요?',
      en: 'How do partners register for access and parking?',
    },
    answer: {
      ko: `입실 순서에 따라 5층 입구에서 보호자 지문을 등록합니다. 등록 후에는 자유롭게 출입하실 수 있습니다.

무료 주차를 이용하려면 출차할 때마다 5층 입구 주차 등록 단말기에서 쿠폰을 적용해 주세요.`,
      en: `We register partners’ fingerprints at the fifth-floor entrance in check-in order. Once registered, partners can come and go freely.

For free parking, apply a coupon at the parking kiosk by the fifth-floor entrance each time you leave the garage.`,
    },
  },
  {
    question: {
      ko: '상담 후 계약금과 환불 규정은?',
      en: 'What are the deposit and refund policies?',
    },
    answer: {
      ko: `∙ 계약금은 전체 이용 금액의 10% 이며 환불 규정은 아래와 같습니다.

- 입실예정일 91일전, 계약후 24시간 이내 : 계약금 전액 환불
- 입실예정일 61일 이전부터 90일 이전까지 : 계약금의 60% 환불
- 입실예정일 31일 이전부터 60일 이전까지 : 계약금의 30% 환불
- 입실예정일 30일 이전부터 : 계약금 환불불가

대기 예약이신 경우 취소기간 제한 없이 예약금 전액 환불되며, 위 환불 규정은 대기 해제된 시점부터 적용됩니다.`,
      en: `∙ The deposit is 10% of the total service fee, and the refund policy is as follows:

- 91 days or more before the due date or within 24 hours of contract: Full refund of deposit
- 61-90 days before the due date: 60% refund of deposit
- 31-60 days before the due date: 30% refund of deposit
- 30 days or less before the due date: No refund of deposit

For those on the waiting list, the full deposit will be refunded without any cancellation period restrictions. The above refund policy applies from the time the waiting list is released.`,
    },
  },
  {
    question: {
      ko: '가족면회 가능한가요?',
      en: 'Are family visits allowed?',
    },
    answer: {
      ko: '∙ 산모님과 신생아의 전염성 감염 예방을 위해 산후조리원 내 외부인 면회는 제한됩니다.',
      en: '∙ To prevent infectious diseases for mothers and newborns, visits by outsiders within the postpartum care center are restricted.',
    },
  },
  {
    question: {
      ko: '객실과 공용 공간에는 어떤 물품이 있나요?',
      en: 'What does the center provide?',
    },
    answer: {
      ko: `객실에는 산모복, 보호자 생활복, 수유 쿠션, 회음부 방석, 슬리퍼, 티슈와 수건이 준비되어 있습니다. 청소할 때 수건과 산모복을 드립니다. 보호자 생활복이 더 필요하면 청소 담당자나 사무실, 신생아실에 요청해 주세요.

유축기, 젖병 소독기, 공기청정기, 드라이기, 스타일러, 정수기, 냉장고와 좌욕기도 이용하실 수 있습니다. 입실 시 드리는 웰컴 기프트에는 어메니티, 물티슈, 생리대, 머그컵 등이 포함되며 재고에 따라 구성이 달라질 수 있습니다.`,
      en: `Rooms come with gowns, partner loungewear, nursing and perineal cushions, slippers, tissues and towels. Housekeeping brings towels and gowns when cleaning your room. Ask housekeeping, the office or the nursery for extra partner loungewear.

You can also use a breast pump, bottle sterilizer, air purifier, hair dryer, clothing care unit, water dispenser, refrigerator and sitz bath. The welcome gift includes toiletries, wipes, sanitary pads and a mug. Contents vary with availability.`,
    },
  },
  {
    question: {
      ko: '입실과 퇴실 때 무엇을 준비해야 하나요?',
      en: 'What should I bring for my stay and for check-out?',
    },
    answer: {
      ko: `칫솔과 치약 등 개인 세면용품, 화장품, 고온 세탁이 가능한 속옷과 양말, 수유 브라, 마스크를 준비해 주세요. 입실 기간에 신생아실에서 사용하는 아기 용품은 조리원에서 제공합니다.

퇴실 당일 오전 8시까지 배냇저고리, 속싸개, 겉싸개, 카시트 등 아기에게 필요한 물품을 신생아실로 전달해 주세요.`,
      en: `Bring toiletries including a toothbrush and toothpaste, cosmetics, underwear and socks suitable for hot washes, nursing bras and masks. We provide the supplies your baby needs in the nursery during your stay.

By 8 am on check-out day, please bring your baby’s undershirt, swaddle, outer wrap, car seat and any other items needed for the trip home to the nursery.`,
    },
  },
  {
    question: {
      ko: '택배는 어디에서 받을 수 있나요?',
      en: 'Where can I collect deliveries?',
    },
    answer: {
      ko: `신선식품과 꽃바구니를 제외한 택배는 5층 입구에서 받으실 수 있습니다. 배송지에 ‘더헬리아산후조리원 5층’을, 수령인란에 성함과 객실 번호를 적어 주세요. 조리원은 배송 물품의 변질, 파손, 분실에 책임을 지지 않습니다.`,
      en: `Collect parcels at the fifth-floor entrance. We cannot accept fresh food or flower baskets. Include “더헬리아산후조리원 5층” in the delivery address and your name and room number in the recipient field. The center is not responsible for spoilage, damage or loss.`,
    },
  },
  {
    question: {
      ko: '산후조리원 비용 잔금 결제는 언제 하나요?',
      en: 'When do I pay the remaining balance?',
    },
    answer: {
      ko: '∙ 입실 당일 계약금 제외한 나머지 금액 결제가 진행됩니다.',
      en: '∙ The remaining balance, excluding the deposit, is paid on the day of admission.',
    },
  },
  {
    question: {
      ko: '첫만남 이용권 및 지역화폐로 결제가 가능한가요?',
      en: 'Can I pay with the First Meeting Voucher or local currency?',
    },
    answer: {
      ko: '∙ 네 가능합니다. 수원페이 이외에도 ‘산후조리비 지원’으로 제공되는 경기지역화폐라면 사용 가능합니다.',
      en: "∙ Yes, it is possible. In addition to Suwon Pay, Gyeonggi Local Currency provided as 'Postpartum Care Support' can be used.",
    },
  },
  {
    question: {
      ko: '산전 서비스를 산후 서비스로 변경할 수 있나요?',
      en: 'Can I change prenatal services to postpartum services?',
    },
    answer: {
      ko: '∙ 조산 또는 해외 거주 등의 이유로 산전서비스를 받을 수 없는 경우에 한하여 증빙서류 제출 시 산전 서비스를 산후 서비스로 대체해드립니다.',
      en: '∙ Only in cases where prenatal services cannot be received due to premature birth or overseas residence, we will replace prenatal services with postpartum services upon submission of supporting documents.',
    },
  },
  {
    question: {
      ko: '그 외 질문사항',
      en: 'Other Inquiries',
    },
    answer: {
      ko: `∙ 전화 상담 문의 : T.{phone}
∙ 카톡 상담 문의 : {kakao}`,
      en: `∙ Phone Inquiry : T.{phone}
∙ KakaoTalk Inquiry : {kakao}`,
    },
  },
  {
    question: {
      ko: '입실과 퇴실은 몇 시인가요?',
      en: 'What time are check-in and check-out?',
    },
    answer: {
      ko: `오전 11시 이후에 입실하실 수 있으며 퇴실은 오전 10시 전까지입니다. 퇴실이 늦어지면 시간당 5만 원이 부과됩니다.

퇴실 당일에는 오전 모자동실을 진행하지 않습니다. 오전 8시까지 아기 용품을 신생아실에 전달하고, 퇴실 전에는 객실 비품이 섞이지 않았는지 짐을 확인해 주세요.`,
      en: `Check in from 11 am and check out before 10 am. Late check-out costs ₩50,000 per hour.

There is no morning rooming-in on check-out day. Bring your baby’s belongings to the nursery by 8 am and check your luggage for any room supplies before you leave.`,
    },
  },
  {
    question: {
      ko: '모자동실은 언제, 어떻게 진행하나요?',
      en: 'When can my baby stay with me in my room?',
    },
    answer: {
      ko: `오전 9시부터 10시까지, 오후 6시 30분부터 8시까지 하루 두 번 진행합니다. 이 시간에는 신생아실을 청소하고 소독하므로 외출을 삼가 주세요.

시작 시간에 맞춰 아기를 객실로 데려다드립니다. 시간이 끝나면 아기를 신생아실로 데려다주세요. 아기 린넨이 더 필요하면 신생아실에서 받으실 수 있습니다. 퇴실 당일에는 오전 모자동실이 없습니다.`,
      en: `Rooming-in takes place from 9 to 10 am and from 6:30 to 8 pm. Please stay in during these times while we clean and disinfect the nursery.

We bring your baby to your room at the start of each session. Please bring your baby back to the nursery afterwards. Extra baby linens are available there. There is no morning session on check-out day.`,
    },
  },
  {
    question: {
      ko: '소아과 회진 때 질문을 남길 수 있나요?',
      en: 'How can I ask the visiting pediatrician a question?',
    },
    answer: {
      ko: `매주 수요일과 토요일 오전 8시에 모든 아기를 대상으로 회진합니다. 따로 신청하실 필요는 없습니다.

궁금한 점은 소아과 상담 신청서에 적어 회진 전날까지 신생아실 입구의 모유 테이블에 올려 주세요. 신생아실에서 개별 전화로 답변을 전해드립니다.`,
      en: `The pediatrician sees every baby at 8 am on Wednesdays and Saturdays. No appointment is needed.

Write your questions on the pediatric consultation form and leave it on the breast milk table at the nursery entrance by the day before rounds. Nursery staff will call you with the answers.`,
    },
  },
  {
    question: {
      ko: '입실 중 외출할 수 있나요?',
      en: 'Can I leave the center during my stay?',
    },
    answer: {
      ko: `산모님은 병원 진료를 위해서만 외출하실 수 있습니다. 외출 전날까지 외출증을 작성해 신생아실 앞 모유 테이블에 올려 주세요. 모자동실 시간에는 외출을 삼가 주세요. 조리원에서는 입실 기간 중 BCG 예방접종을 진행하지 않습니다.`,
      en: `Mothers may leave for medical appointments only. Complete a leave form and place it on the breast milk table outside the nursery by the day before your appointment. Please avoid leaving during rooming-in. The center does not provide BCG vaccination during your stay.`,
    },
  },
  {
    question: {
      ko: '젤리캠은 가족도 볼 수 있나요?',
      en: 'Can family members watch JellyCam?',
    },
    answer: {
      ko: `아기가 신생아실로 이동한 후부터 24시간 시청할 수 있습니다. 산모님 외에 가족 최대 5명까지 등록할 수 있으며 가족 등록은 유료입니다. 자세한 이용 방법은 입실 안내 책자 마지막 페이지를 확인해 주세요.`,
      en: `JellyCam is available around the clock once your baby moves to the nursery. In addition to the mother, up to five family members can register for a fee. See the last page of your welcome guide for instructions.`,
    },
  },
  {
    question: {
      ko: '식사와 간식은 언제 제공되나요?',
      en: 'When are meals and snacks served?',
    },
    answer: {
      ko: `아침은 오전 8시 30분, 점심은 낮 12시 30분, 저녁은 오후 5시 30분에 드립니다. 간식은 오전 10시, 오후 3시, 오후 7시 30분에 제공됩니다.

식사와 간식은 객실 문 앞 테이블에 놓아드립니다. 빈 식기도 같은 곳에 놓아 주세요. 다음 식사 때 이전 식사를 수거하니 가급적 바로 드세요. 외부 음식 반입과 음주, 흡연은 금지되며 음주나 흡연이 확인되면 퇴실 조치됩니다.`,
      en: `Breakfast is at 8:30 am, lunch at 12:30 pm and dinner at 5:30 pm. Snacks arrive at 10 am, 3 pm and 7:30 pm.

We leave meals and snacks on the table outside your door. Please eat promptly and leave empty dishes there. We collect the previous meal at the next service. Outside food, alcohol and smoking are prohibited. Anyone drinking alcohol or smoking will be asked to leave.`,
    },
  },
  {
    question: {
      ko: '보호자 식사는 어떻게 신청하나요?',
      en: 'How do I order meals for my partner?',
    },
    answer: {
      ko: `입실 당일 보호자 점심 1회는 무료이며 다른 날로 변경할 수 없습니다. 객실별 포함 횟수는 이용 요금 페이지에서 확인해 주세요. 추가 식사는 한 끼에 2만 원입니다.

식사 전날 오후 6시까지 신청서를 작성해 신생아실 입구의 모유 테이블에 올려 주세요. 토요일 점심은 그 주 수요일 오후 6시까지 신청해 주세요.`,
      en: `Partners receive one complimentary lunch on check-in day. It cannot be moved to another day. See the Price page for meals included with each suite. Additional meals cost ₩20,000 each.

Leave the order form on the breast milk table at the nursery entrance by 6 pm the day before the meal. For Saturday lunch, submit it by 6 pm on Wednesday of that week.`,
    },
  },
  {
    question: {
      ko: '객실 청소와 세탁은 어떻게 이용하나요?',
      en: 'How do housekeeping and laundry work?',
    },
    answer: {
      ko: `일요일을 제외하고 오전 10시부터 낮 12시 30분까지, 오후 1시 30분부터 5시까지 순서대로 진행합니다. 세탁물은 오전 9시까지 문 앞에 내놓으시면 당일 오후 7시까지 객실 앞으로 가져다드립니다. 오전 9시 이후에 내놓으면 당일 세탁이 어렵습니다.

산모님 개인 세탁물은 세탁망에, 조리원에서 제공한 수건·산모복·보호자 생활복·아기 용품은 세탁 바구니에 넣어 주세요. 개인 아기 용품과 보호자 개인 물품은 세탁할 수 없습니다. 세탁과 건조 과정에서 옷감이 손상될 수 있으니 주의해 주세요.`,
      en: `Housekeeping and laundry run from 10 am to 12:30 pm and 1:30 to 5 pm every day except Sunday. Leave laundry outside your door by 9 am for return by 7 pm. Items left after 9 am cannot be washed that day.

Put the mother’s personal laundry in the mesh bag and center-provided towels, gowns, partner loungewear and baby items in the basket. We cannot wash personal baby items or partners’ own clothes. Washing and drying may damage delicate fabrics.`,
    },
  },
  {
    question: {
      ko: '유축한 모유는 어디에 두면 되나요?',
      en: 'Where should I leave expressed milk?',
    },
    answer: {
      ko: `각 층 공용 공간 테이블에 세척·소독한 깔대기와 젖병이 있습니다. 수량이 부족하면 신생아실에 연락해 주세요.

젖병에 객실 번호, 성함, 날짜, 유축을 마친 시간과 모유량을 적어 주세요. 모유가 담긴 젖병과 사용한 깔대기는 신생아실 입구 앞 테이블에 올려 주세요.`,
      en: `Clean, sterilized pump flanges and bottles are on the common area table on each floor. Contact the nursery if supplies run low.

Label the bottle with your room number, name, date, time you finished pumping and milk volume. Leave the bottle and used flange on the table outside the nursery.`,
    },
  },
  {
    question: {
      ko: '교육 프로그램과 아기 촬영 일정은 어디에서 확인하나요?',
      en: 'Where can I find the class and baby photo schedules?',
    },
    answer: {
      ko: `각 층 공용 공간에 있는 일정표를 확인하고 수업 시간에 맞춰 6층 멀티룸으로 오세요. 강사 사정에 따라 일정이 바뀔 수 있습니다.

스튜디오 촬영과 유료 손발 조형은 6층 공용 공간에서 진행합니다. 촬영은 퇴실일에 가까운 월요일 오전 11시부터 낮 12시 사이에 진행하며, 자세한 내용은 5층 공용 공간의 안내 책자를 확인해 주세요. 베이비 스파는 아기의 제대가 탈락한 후 신생아실에서 개별 안내해 드립니다.`,
      en: `Check the schedule in the common area on your floor and come to the sixth-floor multipurpose room at class time. Times may change depending on the instructor.

Studio photos and paid hand and foot casts take place in the sixth-floor common area. Photos are scheduled between 11 am and noon on a Monday close to check-out. See the brochure on the fifth floor for details. Nursery staff will contact you about baby spa sessions after the umbilical stump falls off.`,
    },
  },
]
