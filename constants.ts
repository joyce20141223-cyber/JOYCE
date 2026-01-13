
import { DecisionNode } from './types';

export const DECISION_TREE: Record<string, DecisionNode> = {
  'START': {
    id: 'START',
    type: 'QUESTION',
    title: '基本門檻檢測',
    question: 'Q1：公司是否已完成「公司登記」或「商業登記」，且有統一編號？',
    options: [
      { label: '是', nextId: 'Q2' },
      { label: '否', nextId: 'FAIL_Q1' }
    ]
  },
  'FAIL_Q1': {
    id: 'FAIL_Q1',
    type: 'RESULT',
    result: {
      status: 'DANGER',
      title: '🛑 無法送件',
      content: '企業貸款的首要條件是合法登記。您需要先完成設立登記並取得統一編號後，才能申請相關融資。'
    }
  },
  'Q2': {
    id: 'Q2',
    type: 'QUESTION',
    title: '基本門檻檢測',
    question: 'Q2：負責人是否年滿 20 歲且具備完全行為能力？',
    options: [
      { label: '是', nextId: 'Q3' },
      { label: '否', nextId: 'FAIL_Q2' }
    ]
  },
  'FAIL_Q2': {
    id: 'FAIL_Q2',
    type: 'RESULT',
    result: {
      status: 'DANGER',
      title: '🛑 無法送件',
      content: '未成年人無法擔任貸款負責人。建議改由具備完全行為能力之對象擔任。'
    }
  },
  'Q3': {
    id: 'Q3',
    type: 'QUESTION',
    title: '基本門檻檢測',
    question: 'Q3：負責人及配偶、公司本身，近半年是否有「退票」、「欠稅」或「強制停卡」紀錄？',
    options: [
      { label: '是', nextId: 'FAIL_Q3' },
      { label: '否', nextId: 'BRANCH_SELECT' }
    ]
  },
  'FAIL_Q3': {
    id: 'FAIL_Q3',
    type: 'RESULT',
    result: {
      status: 'DANGER',
      title: '🛑 極難過件',
      content: '信用瑕疵是銀行天條。建議先修復信用或尋找民間融資管道。',
      tips: '優先處理欠稅與退票紀錄。'
    }
  },
  'BRANCH_SELECT': {
    id: 'BRANCH_SELECT',
    type: 'QUESTION',
    title: '分流審核',
    question: '請選擇您的企業類別：',
    options: [
      { label: '新創公司 (成立未滿 5~8 年)', nextId: 'Q4' },
      { label: '成熟企業 (成立滿 1 年以上)', nextId: 'Q8' },
      { label: '急需資金 / 銀行資格不符', nextId: 'Q12' }
    ]
  },
  'Q4': {
    id: 'Q4',
    type: 'QUESTION',
    title: 'PATH A：新創公司審核',
    question: 'Q4：負責人年齡是否在 18 ~ 45 歲之間？',
    options: [
      { label: '是', nextId: 'Q5' },
      { label: '否', nextId: 'Q8' }
    ]
  },
  'Q5': {
    id: 'Q5',
    type: 'QUESTION',
    title: 'PATH A：新創公司審核',
    question: 'Q5：公司設立登記是否未滿 5 年（部分規定為 8 年內）？',
    options: [
      { label: '是', nextId: 'Q6' },
      { label: '否', nextId: 'Q8' }
    ]
  },
  'Q6': {
    id: 'Q6',
    type: 'QUESTION',
    title: 'PATH A：新創公司審核',
    question: 'Q6：負責人是否已完成 20 小時政府認可的創業輔導課程？',
    options: [
      { label: '是', nextId: 'Q7' },
      { label: '否', nextId: 'FAIL_Q6' }
    ]
  },
  'FAIL_Q6': {
    id: 'FAIL_Q6',
    type: 'RESULT',
    result: {
      status: 'WARNING',
      title: '🛑 暫停送件',
      content: '需先補齊 20 小時創業輔導課程證書。',
      tips: '可至中小企業網路大學校線上修課。'
    }
  },
  'Q7': {
    id: 'Q7',
    type: 'QUESTION',
    title: 'PATH A：新創公司審核',
    question: 'Q7：負責人出資額是否佔公司實收資本額 20% 以上？',
    options: [
      { label: '是', nextId: 'SUCCESS_A' },
      { label: '否', nextId: 'FAIL_Q7' }
    ]
  },
  'FAIL_Q7': {
    id: 'FAIL_Q7',
    type: 'RESULT',
    result: {
      status: 'WARNING',
      title: '🛑 暫停送件',
      content: '出資額比例不符規範。',
      tips: '負責人持股需調整至 20% 以上。'
    }
  },
  'SUCCESS_A': {
    id: 'SUCCESS_A',
    type: 'RESULT',
    result: {
      status: 'SUCCESS',
      title: '🎉 符合「青年創業貸款」資格',
      content: '您的條件完全符合青創貸款規範。',
      tips: '100萬以下免計畫書，審核極快。'
    }
  },
  'Q8': {
    id: 'Q8',
    type: 'QUESTION',
    title: 'PATH B：成熟企業審核',
    question: 'Q8：公司成立時間是否滿 1 年？',
    options: [
      { label: '是', nextId: 'Q9' },
      { label: '否', nextId: 'FAIL_Q8' }
    ]
  },
  'FAIL_Q8': {
    id: 'FAIL_Q8',
    type: 'RESULT',
    result: {
      status: 'WARNING',
      title: '⚠️ 難度較高',
      content: '成立未滿一年之成熟企業，銀行授信極為嚴格。',
      tips: '建議改走青創路徑或找融資公司。'
    }
  },
  'Q9': {
    id: 'Q9',
    type: 'QUESTION',
    title: 'PATH B：成熟企業審核',
    question: 'Q9：近一年報稅年營收（401表）是否達 100 萬元以上？',
    options: [
      { label: '是', nextId: 'Q11' },
      { label: '否', nextId: 'FAIL_Q9' }
    ]
  },
  'FAIL_Q9': {
    id: 'FAIL_Q9',
    type: 'RESULT',
    result: {
      status: 'WARNING',
      title: '⚠️ 銀行意願低',
      content: '營收低於百萬，會被視為小規模營業人。',
      tips: '建議尋找微型企貸專案。'
    }
  },
  'Q11': {
    id: 'Q11',
    type: 'QUESTION',
    title: 'PATH B：成熟企業審核',
    question: 'Q11：實收資本額是否合理？（非 1~5 萬之極低資本額）',
    options: [
      { label: '是', nextId: 'SUCCESS_B' },
      { label: '否', nextId: 'FAIL_Q11' }
    ]
  },
  'FAIL_Q11': {
    id: 'FAIL_Q11',
    type: 'RESULT',
    result: {
      status: 'WARNING',
      title: '⚠️ 建議先優化',
      content: '低資本額會嚴重限制核貸額度。',
      tips: '建議先辦理增資再送件。'
    }
  },
  'SUCCESS_B': {
    id: 'SUCCESS_B',
    type: 'RESULT',
    result: {
      status: 'SUCCESS',
      title: '🎉 符合「一般中小企業貸款」資格',
      content: '條件穩定，適合向往來銀行申請週轉金。',
      tips: '準備好近 3 年財報與 401 表。'
    }
  },
  'Q12': {
    id: 'Q12',
    type: 'QUESTION',
    title: 'PATH C：替代方案',
    question: 'Q12：是否有「應收帳款」或「客戶支票」？',
    options: [
      { label: '是', nextId: 'SUCCESS_C1' },
      { label: '否', nextId: 'Q13' }
    ]
  },
  'SUCCESS_C1': {
    id: 'SUCCESS_C1',
    type: 'RESULT',
    result: {
      status: 'SUCCESS',
      title: '💡 適合「應收帳款貼現」',
      content: '看交易對手信用，撥款快速。',
      tips: '利率較高 (5-12%)，適合作為短期過渡。'
    }
  },
  'Q13': {
    id: 'Q13',
    type: 'QUESTION',
    title: 'PATH C：替代方案',
    question: 'Q13：是否有不動產可提供抵押？',
    options: [
      { label: '是', nextId: 'SUCCESS_C2' },
      { label: '否', nextId: 'FAIL_C' }
    ]
  },
  'SUCCESS_C2': {
    id: 'SUCCESS_C2',
    type: 'RESULT',
    result: {
      status: 'SUCCESS',
      title: '💡 適合「擔保貸款」',
      content: '有擔保品可大幅提升過件率與額度。',
      tips: '適合較大金額的長期資金需求。'
    }
  },
  'FAIL_C': {
    id: 'FAIL_C',
    type: 'RESULT',
    result: {
      status: 'DANGER',
      title: '🛑 目前條件極難貸款',
      content: '目前不符合主流融資管道，建議先優化財務報表。',
      tips: '先進行增資或改善負責人信用。'
    }
  }
};
