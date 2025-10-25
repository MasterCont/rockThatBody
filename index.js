// POV POLINA ABSOLUTE
const process = require('node:process');
const sound = require('sound-play')
const {join} = require("node:path");


const output = async (words, sleep, speed = 70, endL = true) => {
    return new Promise((resolve) => {
        let iteration = 0;
        let array = words.split('');

        let interval = setInterval(() => {
            if (iteration < array.length) {
                process.stdout.write(array[iteration]);
                ++iteration;
            } else {
                if (endL) process.stdout.write("\n");
                setTimeout(() => { resolve(true) }, sleep * 1000 );
                clearInterval(interval);
            }
        }, speed);

    });

}

(async () => {

    await output('[--- MasterCont presents ---]', 2,70, false);
    await output('\033[2J\r', 0,70, false);
    await output('[---    Rock that body   ---]', 2,70, false);
    await output('\033[2J\r', 0,70, false);
    await output('3', 0.2,70, false);
    await output('\033[2J\r', 0,70, false);
    await output('2', 0.2,70, false);
    await output('\033[2J\r', 0,70, false);
    await output('1', 0.2,70, false);
    await output('\033[2J\r', 0,70, false);
    await output('GO!', 0.1,70, false);
    await output('\033[2J\r', 0,70, false);

    sound.play(join(__dirname, "PureMiND - Rock That Body.mp3"));

    await output('', 0.5, 70, false);

    await output('I wanna da-, I wanna dance in the lights', 0.8,70);
    await output('I wanna ro-, I wanna ', 0.005,  70,false);
    await output('rock ', 0.0, 70,false);
    await output('your ', 0.0, 70,false);
    await output('body', 0.7);
    await output('I wanna go, I wanna go for a ride', 0.8, 70);
    await output('Hop in the music and ', 0.005, 70, false);
    await output('rock ', 0.0, 70, false);
    await output('your ', 0.0, 70, false);
    await output('body', 0.4, 70);

    await output('', 0.0, 70);

    await output('I wanna da-, I wanna dance in the lights', 0.8, 70);
    await output('I wanna ro-, I wanna ', 0.005, 70, false);
    await output('rock ', 0.0, 70, false);
    await output('your ', 0.0, 70, false);
    await output('body', 0.8, 70);
    await output('I wanna go, I wanna go for a ride', 0.8, 70);
    await output('Hop in the music and ', 0.005, 70, false);
    await output('rock ', 0.0, 70, false);
    await output('your ', 0.0, 70, false);
    await output('body', 0.4, 70);

    await output('', 0.0, 70);

    await output('Rock that body, ', 0.020, 50, false);
    await output('come on, come on, ', 0.0, 20, false);
    await output('rock that body', 0.0, 40);
    await output('(rock your body)', 0.0, 50);

    await output('Rock that body, ', 0.0, 70, false);
    await output('come on, come on, ', 0.0, 20, false);
    await output('rock ', 0.3, 40, false);
    await output('that ', 0.3, 40, false);
    await output('bo', 0.3, 40, false);
    await output('dy', 0.3, 40);

    await output('Rock that body, ', 0.0, 70, false);
    await output('come on, come on, ', 0.0, 20, false);
    await output('rock that body', 0.0, 40);
    await output('(rock your body)', 0.0, 50);

    await output('Rock that body, ', 0.0, 70, false);
    await output('come on, come on, ', 0.0, 20, false);
    await output('rock ', 0.3, 40, false);
    await output('that ', 0.3, 40, false);
    await output('bo', 0.3, 40, false);
    await output('dy', 0.3, 40);

    process.exit(0);
})();

