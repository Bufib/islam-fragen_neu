export type AppLanguage = 'de' | 'ar'

export type Language = {
  id: number
  language_code: AppLanguage
}

export type QuestionCategory = {
  id: number
  created_at: string
  category_name: string
  language_code: AppLanguage
}

export type QuestionSubcategory = {
  id: number
  created_at: string
  subcategory_name: string
  language_code: AppLanguage
}

export type Question = {
  id: number
  created_at: string
  title: string
  question: string
  answer: string | null
  answer_khamenei: string | null
  answer_sistani: string | null
  question_category_name: string
  question_subcategory_name: string
  language_code: AppLanguage
  related_question: string[] | null
}

export type QuestionStatus = {
  id: number
  status_code: string
  language_code: AppLanguage
}

export type UserQuestion = {
  id: number
  user_id: string
  username: string | null
  title: string
  question: string
  answer: string | null
  age: number
  gender: string
  marja: string
  has_read_answer: boolean | null
  update_answered_at: string | null
  created_at: string
  has_read_at: string | null
  external_url: string[] | null
  internal_url: string[] | null
  status: string
}

export type UserToken = {
  id: number
  expo_push_token: string
  created_at: string
  platform: string | null
  user_id: string | null
  guest_id: string | null
  app_version: string | null
  language_code: AppLanguage | null
}

export type AppUser = {
  id: number
  user_id: string
  username: string
  email: string
  role: string
  created_at: string
}

export type PushNotification = {
  id: number
  created_at: string
  title: string | null
  body: string | null
  language_code: AppLanguage | null
}

export type PendingNotification = {
  id: number
  user_id: string
  expo_push_token: string
  title: string | null
  body: string | null
  created_at: string
}

export type Pdf = {
  id: number
  created_at: string
  pdf_filename: string
  language_code: AppLanguage
  pdf_topic: string[]
  pdf_title: string
  pdf_author: string
  isBook: boolean
}

export type Topic = {
  id: number
  created_at: string
  topic_name: string
  language_code: AppLanguage | null
}

export type Paypal = {
  id: number
  link: string
}

export type Version = {
  id: number
  app_version: string
  question_data_version: string
  paypal_data_version: string
  pdf_data_version: string;

}