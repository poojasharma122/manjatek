export const NoSubscription = {
    play_time: 0,
    chat_with_chessy: false,
    change_board_color: false,
    change_assistant_voice: false,
    change_predefined_questions: false,
    change_notation: false,
    change_sound_settings: false,
    view_captured_pieces: false,
}

export const BronzeSub = {
    play_time: 7200,
    chat_with_chessy: true,
    change_board_color: false,
    change_assistant_voice: false,
    change_predefined_questions: false,
    change_notation: true,
    change_sound_settings: true,
    view_captured_pieces: true,
}

export const SilverSub = {
    play_time: 18000,
    chat_with_chessy: true,
    change_board_color: true,
    change_assistant_voice: true,
    change_predefined_questions: false,
    change_notation: true,
    change_sound_settings: true,
    view_captured_pieces: true,
}

export const GoldSub = {
    play_time: 43200,
    chat_with_chessy: true,
    change_board_color: true,
    change_assistant_voice: true,
    change_predefined_questions: true,
    change_notation: true,
    change_sound_settings: true,
    view_captured_pieces: true,
}

export const PlatinumSub = {
    play_time: 'Korlátlan',
    chat_with_chessy: true,
    change_board_color: true,
    change_assistant_voice: true,
    change_predefined_questions: true,
    change_notation: true,
    change_sound_settings: true,
    view_captured_pieces: true,
}

export const subPermissions = [
    {
        id: 0,
        Feature:'játékidő',
        Bronze: 7200,
        Silver: 18000,
        Gold: 43200, 
        Platinum: 'Korlátlan',
    },
    {
        id: 1,
        Feature:'beszélgetés Chessy-vel',
        Bronze: true,
        Silver: true,
        Gold: true, 
        Platinum: true,
    },
    {
        id: 2,
        Feature:'tábla színének módosítása',
        Bronze: false,
        Silver: true,
        Gold: true, 
        Platinum: true,
    },
    {
        id: 3,
        Feature:'asszisztens hangjának módosítása',
        Bronze: false,
        Silver: true,
        Gold: true, 
        Platinum: true,
    },
    {
        id: 4,
        Feature:'előre definiált kérdések módosítása',
        Bronze: false,
        Silver: false,
        Gold: true, 
        Platinum: true,
    },
    {
        id: 5,
        Feature:'notáció módosítása',
        Bronze: true,
        Silver: true,
        Gold: true, 
        Platinum: true,
    },
    {
        id: 6,
        Feature:'hangbeállítások módosítása',
        Bronze: true,
        Silver: true,
        Gold: true, 
        Platinum: true,
    },
    {
        id: 7,
        Feature:'elfogott bábuk megtekintése',
        Bronze: true,
        Silver: true,
        Gold: true, 
        Platinum: true,
    },
]