document.getElementById('animate button').addEventListener('click', function ())
{
    const box = document.getElementById('box');
    let startTime = null;
    const duration = 1000;
    const startPosition = 0;
    const endPosition = 300;
}
function animate(currentTime){
    if(startTime===null)startTime=
    currentTime;
    const elapsed = currentTime-startTime;
    const progress = Math.min(elapsed/duration,1);
    const newx = startPosition+(endPosition-startPosition) *progress;
    box.style.transform = translatex({newX});

    if(progress < 1){requestAnimationFrame(animate)};
    {requestAnimationFrame(animate);};

}
