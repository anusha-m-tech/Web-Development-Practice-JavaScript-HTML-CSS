let sentence = "My name is Anusha."

function formatSentence(sentence){
    let splitSentence = sentence.split(" ");
    let joinedSetence = splitSentence.join("-");
    return joinedSetence;
}

console.log(formatSentence(sentence));