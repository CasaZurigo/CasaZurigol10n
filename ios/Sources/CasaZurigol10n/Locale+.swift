//
//  Locale+.swift
//  CasaZurigol10n
//

import Foundation

public extension Locale {
    // iOS formats in English when the phone has none of the app's languages, while the texts fall back to German.
    static var app: Locale {
        var components = Locale.Components(locale: .current)
        components.languageComponents = Locale.Language.Components(identifier: SupportedLanguage.current.rawValue)
        return Locale(components: components)
    }
}
