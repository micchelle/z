Algorithm SentenceStats
Variables length, words, vowels : Integer
Variables ch : Character

length ← 0
words ← 0
vowels ← 0

Read sentence (ending with '.')

For each character ch in sentence do
    length ← length + 1
    If ch ∈ {a, e, i, o, u, A, E, I, O, U} then
        vowels ← vowels + 1
    EndIf
    If ch = ' ' then
        words ← words + 1
    EndIf
EndFor

words ← words + 1   // Last word

Write "Length of sentence: ", length
Write "Number of words: ", words
Write "Number of vowels: ", vowels
EndAlgorithm