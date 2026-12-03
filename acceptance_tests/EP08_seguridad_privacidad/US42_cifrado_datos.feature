Feature: EP08 Seguridad y Privacidad

  Scenario: US42 Cifrado de datos sensibles en reposo y en tránsito
    Given cualquier registro se guarda o transmite
    When se almacena en la base de datos o viaja por la red
    Then se usa cifrado en reposo y cifrado en tránsito mediante HTTPS o TLS