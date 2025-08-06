import React, {useLayoutEffect, useRef} from 'react';
import {useFrame, useThree} from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Logo = React.forwardRef(({ onClick, isFlipped, ...props }, ref) => {
    const meshRef = useRef();
    const groupRef = useRef();

    const {scene, camera} = useThree();

    useLayoutEffect(() => {
        // Clear any existing ScrollTriggers
        ScrollTrigger.getAll().forEach(trigger => {
            if (trigger.trigger && trigger.trigger.closest('.scroll-section-outer')) {
                trigger.kill();
            }
        });

        const tl = gsap.timeline();

        tl.to(camera.position, {
            x: 7,
            y: -2.5,
            z: 4,
            scrollTrigger: {
                trigger: 'body', // Trigger earlier
                start: 'top top',
                end: '40% top', // End before horizontal scroll starts
                scrub: true,
                immediateRender: false,
                markers:true
            }
        })
            .to(scene.rotation, {
                x: 0,
                y: 1.3,
                z: 0,
                scrollTrigger: {
                    trigger: 'body', // Trigger earlier
                    start: 'top top',
                    end: '40% top', // End before horizontal scroll starts
                    scrub: true,
                    immediateRender: false,
                }
            })
            .to(scene.scale, {
                scaleX:0,
                scaleY:0,
                scaleZ:0,
                scrollTrigger: {
                    trigger: 'body', // Trigger earlier
                    start: '50% top',
                    end: '50% top', // End before horizontal scroll starts
                    scrub: true,
                    immediateRender: false,
                }
            });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.trigger && trigger.trigger.closest('.hero-section')) {
                    trigger.kill();
                }
            });
        };
    }, [scene, camera]);

    // Floating animation
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.01;
            meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
        }
    });

    try {
        const { nodes, materials } = useGLTF('/synaptinc-logo.glb');

        return (
            <group ref={ref || groupRef} {...props} dispose={null}>
                <group ref={meshRef}>
                    {nodes.Curve && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve001 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve001.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve002 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve002.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve003 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve003.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve004 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve004.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve005 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve005.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve006 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve006.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                    {nodes.Curve007 && (
                        <mesh
                            castShadow
                            receiveShadow
                            geometry={nodes.Curve007.geometry}
                            material={materials.Material}
                            scale={1}
                        />
                    )}
                </group>
            </group>
        );
    } catch (error) {
        console.error('Error loading GLTF model:', error);
        // Fallback cube if model fails to load
        return (
            <group ref={ref || groupRef} {...props}>
                <mesh ref={meshRef}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="white" />
                </mesh>
            </group>
        );
    }
});

useGLTF.preload('/synaptinc-logo.glb');

export { Logo };