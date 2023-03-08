import React, { useEffect, useState } from "react";
import * as PIXI from "pixi.js";
import { Spine } from "pixi-spine";

const Bridge = () => {
    const [pageLoaded, setPageLoaded] = useState(false);
    useEffect(() => {
        const app = new PIXI.Application({
            width: 380,
            height: 300,
            transparent: true,
            resolution: window.devicePixelRatio * 3 || 1
        })

        app.loader.add(
            "animation",
            "spines/trollUI_1.json"
        )
        .load(function (loader, resources) {
            console.log(resources.animation)
            const animation = new Spine(resources.animation.spineData);

            animation.scale.set(0.0955);
            animation.x = 25;
            animation.y = -35;
    

            app.stage.addChild(animation);

            if (animation.state.hasAnimation("Animation")) {
                animation.state.setAnimation(0, "Animation", true);
            }

            app.start();
        })
    }, []);

    return (
        <div id={"animation"} />
    )
}
export default Bridge