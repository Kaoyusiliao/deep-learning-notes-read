# 第 12 章 LLM 训练工程：显存、计算与并行训练

> 原书章节入口：[Part 5：LLM 基础：架构、训练与规模化](https://datawhalechina.github.io/deep-learning-notes/zh/index-parts/part05.html)

## 本章小节

- [12.1 LLM 训练显存账本：参数、激活与状态](/ch12/ch12.1-memory-ledger)
- [12.2 FLOPs、Memory 与 Arithmetic Intensity：为什么不是只看计算量](/ch12/ch12.2-roofline)
- [12.3 Profiling：怎么知道代码慢在哪里](/ch12/ch12.3-profiling)
- [12.4 Mixed Precision：FP32、FP16、BF16 与 Loss Scaling](/ch12/ch12.4-mixed-precision)
- [12.5 Gradient Accumulation：显存不够时如何模拟大 Batch](/ch12/ch12.5-gradient-accumulation)
- [12.6 Activation Checkpointing：用重计算换显存](/ch12/ch12.6-activation-checkpointing)
- [12.7 现代 Attention API 与 Hugging Face Kernels](/ch12/ch12.7-modern-attention-apis)
- [12.8 Triton 入门：什么时候需要自己写 Kernel](/ch12/ch12.8-triton)
- [12.9 分布式训练入门：DDP、ZeRO 与 FSDP 的直觉](/ch12/ch12.9-distributed-training)
- [12.10 大模型 Checkpoint：模型、优化器与分布式状态如何恢复](/ch12/ch12.10-large-model-checkpoint)
- [12.11 Chapter 12 练习题：LLM 训练工程](/ch12/ch12.11-exercises)
