# How everything connects

The main fields only. Every column of auth is in `platform/auth/README.md`; the other modules' are in their `tables` folders.

- **Full line:** a real link in the database.
- **Dotted line:** the other module saves the person's `user_id`, with no database link, so each module stands alone.
- **1, 0..1, \*:** one, none or one, many.
- **Built:** auth. The other modules have tables, but no code yet.

```mermaid
classDiagram
  direction TB
  class Role {
    role_code
    display_name
    is_active
  }
  class Permission {
    permission_code
    module
    is_active
  }
  class RolePermission {
    role_id
    permission_id
  }
  class User {
    user_id
    role_id
    name, email, mobile
    is_active
    signUp()
    logIn()
    changePassword()
    hasPermission()
  }
  class Device {
    device_id
    device_type, os, browser
    last_seen_at
  }
  class Session {
    session_id
    token_hash
    ip, country, city
    expires_at
    logOut()
  }
  class OneTimeCode {
    purpose
    code_hash
    expires_at
  }
  class LinkedAccount {
    provider
    provider_user_id
  }
  class SecurityEvent {
    action, reason
    ip, device, place
    done_by
    happened_at
  }
  class Profile {
    user_id
    money_style
    adult_confirmed_at
  }
  class PrivacyAgreement {
    privacy_version
    agreed_at
  }
  class LessonProgress {
    user_id
    lesson_id
    step
    finished_at
  }
  class QuizAttempt {
    user_id
    quiz_id
    correct, questions
  }
  class Visit {
    visitor_id
    user_id
    came_from, campaign
  }
  class Consent {
    visitor_id
    user_id
    agreed
  }
  class PageView {
    path
    active_seconds
  }
  class Event {
    action
    item_id
  }
  class Feature {
    feature_key
    is_on
    percent
  }
  class Assignment {
    user_id
    variant
  }

  Role "1" --> "*" RolePermission : allows
  Permission "1" --> "*" RolePermission : is given by
  Role "0..1" --> "*" User : is the role of
  User "1" --> "*" Device : uses
  Device "1" --> "*" Session : is logged in with
  User "1" --> "*" OneTimeCode : is sent
  User "1" --> "*" LinkedAccount : can log in with
  User "0..1" --> "*" SecurityEvent : leaves a record in

  User "1" ..> "0..1" Profile : profile
  Profile "1" --> "*" PrivacyAgreement : agreed to
  User "1" ..> "*" LessonProgress : progress
  User "1" ..> "*" QuizAttempt : progress
  User "0..1" ..> "*" Visit : tracking
  User "0..1" ..> "*" Consent : tracking
  Visit "1" --> "*" PageView : opens
  Visit "1" --> "*" Event : does
  PageView "0..1" --> "*" Event : happens on
  User "1" ..> "*" Assignment : experiments
  Feature "1" --> "*" Assignment : is given in

  classDef auth fill:#d9f2ec,stroke:#0b7f79,color:#0b1b33
  classDef main fill:#0b7f79,stroke:#0b1b33,color:#ffffff
  classDef later fill:#fff3d6,stroke:#c98a1b,color:#0b1b33
  cssClass "Role,Permission,RolePermission,Device,Session,OneTimeCode,LinkedAccount,SecurityEvent" auth
  cssClass "User" main
  cssClass "Profile,PrivacyAgreement,LessonProgress,QuizAttempt,Visit,Consent,PageView,Event,Feature,Assignment" later
```

Green is auth. Yellow is the rest of PFG. The same picture is in `class-diagram.png`.
