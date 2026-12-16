# 深度学习笔记 · 阅读笔记

这是逐章阅读 [Datawhale《深度学习笔记》](https://datawhalechina.github.io/deep-learning-notes/zh/index.html) 留下的个人笔记：每节一页，先记要点，再写自己的理解，最后记录仍存疑、需要验证的地方。

## 使用约定

- 目录结构与原书一致：Part → Chapter → 小节，章节编号保留原书编号。
- 每节页面固定三段：**要点**（原书讲了什么）、**我的理解**（我如何理解、与哪些知识相连）、**疑问与验证**（尚不确定的判断 + 验证方式）。
- 每节顶部的引用链接指回原书对应页面，便于随时对照原文。

## 章节索引

### Part 1：深度学习基础

- [第 1 章 深度学习简介](/ch01/)：[1.1 神经网络：一个可学习的函数](/ch01/ch1.1-neural-network) · [1.2 损失函数：模型如何知道自己错了多少](/ch01/ch1.2-loss-function) · [1.3 前向传播、反向传播与计算图](/ch01/ch1.3-computation-graph) · [1.4 梯度下降：从梯度到参数更新](/ch01/ch1.4-gradient-descent) · [1.5 为什么神经网络能够被训练：高维空间中的优化直觉](/ch01/ch1.5-why-neural-networks-can-be-trained) · [1.6 Chapter 1 练习题：深度学习简介](/ch01/ch1.6-exercises)
- [第 2 章 PyTorch 入门](/ch02/)：[2.1 PyTorch 中的自动微分：从前向计算到反向传播](/ch02/ch2.1-automatic-differentiation) · [2.2 PyTorch 中的梯度模式：控制计算图的记录](/ch02/ch2.2-autograd-contexts) · [2.3 PyTorch 中的数据加载：Dataset、DataLoader 与批处理](/ch02/ch2.3-dataset-and-dataloader) · [2.4 PyTorch 中的 nn.Module：组织模型、参数与状态](/ch02/ch2.4-nn-module) · [2.5 PyTorch 中的优化器：从手动更新到参数组与状态管理](/ch02/ch2.5-optimizer) · [2.6 PyTorch 中的训练循环：把数据、模型和优化器连接起来](/ch02/ch2.6-training-loop) · [2.7 PyTorch 中的 Checkpoint：中断训练后如何继续](/ch02/ch2.7-checkpoint-resuming) · [2.8 Chapter 2 练习题： PyTorch 基础与训练流程](/ch02/ch2.8-exercises)
- [第 3 章 多层感知机：从单层到深层的非线性建模](/ch03/)：[3.1 从线性分类器到 MLP：为什么需要隐藏层](/ch03/ch3.1-from-linear-model-to-mlp) · [3.2 激活函数：给神经网络加入非线性](/ch03/ch3.2-activation-functions) · [3.3 Softmax 与 Cross Entropy：从 logits 到分类损失](/ch03/ch3.3-softmax-cross-entropy) · [3.4 线性层的前向传播与反向传播](/ch03/ch3.4-linear-layer) · [3.5 用 NumPy 搭建完整 MLP](/ch03/ch3.5-mlp-from-scratch) · [3.6 用 NumPy 在 MNIST 上训练 MLP](/ch03/ch3.6-train-mlp-on-mnist) · [3.7 反向传播检查：用数值梯度验证手写 backward](/ch03/ch3.7-gradient-checking) · [3.8 用 PyTorch nn.Module 重新实现 MLP](/ch03/ch3.8-mlp-with-pytorch) · [3.9 Chapter 3 练习题：多层感知机](/ch03/ch3.9-exercises)
- [第 4 章 优化算法：神经网络如何更新参数](/ch04/)：[4.1 从梯度下降到 SGD](/ch04/ch4.1-gradient-descent) · [4.2 Momentum 与 Nesterov Momentum](/ch04/ch4.2-momentum-nesterov) · [4.3 Adagrad：自适应学习率的起点](/ch04/ch4.3-adagrad) · [4.4 RMSprop 与 Adadelta：修正学习率衰减](/ch04/ch4.4-rmsprop-adadelta) · [4.5 Adam：Momentum 与 RMSprop 的结合](/ch04/ch4.5-adam) · [4.6 AdamW：解耦权重衰减](/ch04/ch4.6-adamw) · [4.7 Muon：矩阵参数的正交化更新](/ch04/ch4.7-muon) · [4.8 优化器地图：不同优化算法该在什么时候使用](/ch04/ch4.8-optimizer-practice) · [4.9 学习率调度器：让学习率随训练过程变化](/ch04/ch4.9-learning-rate-schedulers) · [4.10 Chapter 4 练习题：优化算法](/ch04/ch4.10-exercises)

### Part 2：卷积神经网络

- [第 5 章 卷积神经网络：从局部感知到全局建模](/ch05/)：[5.1 从 MLP 到 CNN：为什么图像需要卷积](/ch05/ch5.1-from-mlp-to-cnn) · [5.2 卷积层的计算：Kernel、Padding、Stride 与通道](/ch05/ch5.2-convolution) · [5.3 从零实现 Conv2d：从滑动窗口到 PyTorch 模块](/ch05/ch5.3-conv2d-from-scratch) · [5.4 池化与下采样：Max Pooling，Avg Pooling 和 Adaptive Pooling](/ch05/ch5.4-pooling-and-downsampling) · [5.5 搭建一个简单 CNN：从特征提取到图像分类](/ch05/ch5.5-build-a-simple-cnn) · [5.6 LeNet：卷积、池化与全连接的早期模板](/ch05/ch5.6-lenet) · [5.7 Chapter 5 练习题：卷积神经网络](/ch05/ch5.7-exercises)
- [第 6 章 正则化与归一化：让深层网络更稳定](/ch06/)：[6.1 为什么深层网络需要正则化与归一化](/ch06/ch6.1-why-regularization-and-normalization) · [6.2 Dropout：通过随机失活减少过拟合](/ch06/ch6.2-dropout) · [6.3 BatchNorm：利用 batch 统计量稳定训练](/ch06/ch6.3-batch-normalization) · [6.4 LayerNorm：在单个样本内部归一化特征](/ch06/ch6.4-layer-normalization) · [6.5 InstanceNorm：对样本的每个通道进行归一化](/ch06/ch6.5-instance-normalization) · [6.6 GroupNorm：在通道组内归一化特征](/ch06/ch6.6-group-normalization) · [6.7 RMSNorm：不做均值中心化的特征尺度归一化](/ch06/ch6.7-rms-normalization) · [6.8 归一化方法的统一视角：统计量到底在哪些维度上计算](/ch06/ch6.8-normalization-unified-view) · [6.9 Chapter 6 练习题：正则化与归一化](/ch06/ch6.9-exercises)

### Part 4：Attention 机制与 Transformer

- [第 9 章 Attention 与 Transformer：从动态检索到序列建模](/ch09/)：[9.1 Bahdanau Attention：从信息压缩到动态检索](/ch09/ch9.1-bahdanau-attention) · [9.2 Cross-Attention：一个序列查询另一个序列](/ch09/ch9.2-cross-attention) · [9.3 Self-Attention：序列内部的信息交互](/ch09/ch9.3-self-attention) · [9.4 Multi-Head Attention：从单一视角到多重视角](/ch09/ch9.4-multi-head-attention) · [9.5 Positional Encoding：给 Attention 补上位置信息](/ch09/ch9.5-positional-encoding) · [9.6 Transformer Encoder：把 Self-Attention 堆起来](/ch09/ch9.6-transformer-encoder) · [9.7 Transformer Decoder：Masked Self-Attention 与 Cross-Attention](/ch09/ch9.7-transformer-decoder) · [9.8 Encoder-Decoder Transformer：把 Encoder 和 Decoder 连接起来](/ch09/ch9.8-encoder-decoder-transformer) · [9.9 KV Cache：为什么推理时不用重复算过去](/ch09/ch9.9-kv-cache) · [9.10 Transformer 的三种不同架构：理解、生成与输入输出转换](/ch09/ch9.10-transformer-architectures) · [9.11 Hugging Face Transformers API：从结构到调用](/ch09/ch9.11-hugging-face-transformers-api) · [9.12 Chapter 9 练习题：Attention 与 Transformer](/ch09/ch9.12-exercises)
- [第 10 章 高效 Attention 实现：从 Memory-Efficient Attention 到 FlashAttention](/ch10/)：[10.1 为什么 Attention 是 IO-Bound](/ch10/ch10.1-attention-is-io-bound) · [10.2 FlashAttention v1：消除 Attention 的 IO 瓶颈](/ch10/ch10.2-flash-attention-v1)

### Part 5：LLM 基础：架构、训练与规模化

- [第 11 章 从零实现 GPT：从 Transformer Decoder 到 GPT-2](/ch11/)：[11.1 语言模型在预测什么：Next-Token Prediction](/ch11/ch11.1-next-token-prediction) · [11.2 MiniGPT：从 Causal GPT Block 到语言模型](/ch11/ch11.2-minigpt) · [11.3 Tokenizer：字符、BPE 与词表](/ch11/ch11.3-tokenizer) · [11.4 Embedding、LM Head 与 Weight Tying](/ch11/ch11.4-weight-tying) · [11.5 在 TinyStories 上训练 MiniGPT](/ch11/ch11.5-train-minigpt) · [11.6 从训练到生成：Temperature、Top-k、Top-p](/ch11/ch11.6-generation) · [11.7 GPT-2：从 MiniGPT 到预训练语言模型](/ch11/ch11.7-gpt2-vs-minigpt) · [11.8 Chapter 11 练习题：从零实现 GPT-2](/ch11/ch11.8-exercises)
- [第 12 章 LLM 训练工程：显存、计算与并行训练](/ch12/)：[12.1 LLM 训练显存账本：参数、激活与状态](/ch12/ch12.1-memory-ledger) · [12.2 FLOPs、Memory 与 Arithmetic Intensity：为什么不是只看计算量](/ch12/ch12.2-roofline) · [12.3 Profiling：怎么知道代码慢在哪里](/ch12/ch12.3-profiling) · [12.4 Mixed Precision：FP32、FP16、BF16 与 Loss Scaling](/ch12/ch12.4-mixed-precision) · [12.5 Gradient Accumulation：显存不够时如何模拟大 Batch](/ch12/ch12.5-gradient-accumulation) · [12.6 Activation Checkpointing：用重计算换显存](/ch12/ch12.6-activation-checkpointing) · [12.7 现代 Attention API 与 Hugging Face Kernels](/ch12/ch12.7-modern-attention-apis) · [12.8 Triton 入门：什么时候需要自己写 Kernel](/ch12/ch12.8-triton) · [12.9 分布式训练入门：DDP、ZeRO 与 FSDP 的直觉](/ch12/ch12.9-distributed-training) · [12.10 大模型 Checkpoint：模型、优化器与分布式状态如何恢复](/ch12/ch12.10-large-model-checkpoint) · [12.11 Chapter 12 练习题：LLM 训练工程](/ch12/ch12.11-exercises)

### Part 6：LLM 应用：评测、性能与推理系统

- [第 16 章 LLM 推理系统：从 Request 到 GPU Execution](/ch16/)：[16.1 从 generate() 到 Inference Engine：为什么大模型推理需要一个系统](/ch16/ch16.1-inference-engine)

### Part 8：LLM Serving：现代推理引擎与高性能服务

- [第 18 章 vLLM：从 LLM 推理到高性能推理框架](/ch18/)：[18.1 从 generate() 到 vLLM：为什么推理需要一个 Engine](/ch18/ch18.1-vllm-overview)
