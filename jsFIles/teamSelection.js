function TeamSelection(players, teamSize){
    players = [...new Set(players)];

    let results = [];
    function backtrack(start,current){
        if(current.length === teamSize){
            results.push([...current]);
            return;
        }
        for(let i = start; i<players.length;i++){
            current.push(players[i]);
            backtrack(i + 1, current);
            current.pop()
        }
    }
    backtrack(0, []);
    return results;
}